import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { google } from 'googleapis';
import { createClient } from '@supabase/supabase-js';

const app = express();
const PORT = 3000;

// Body parser
app.use(express.json());

// Setup local backup database path
const BACKUP_FILE_PATH = path.join(process.cwd(), 'leads_backup.json');
const CONFIG_FILE_PATH = path.join(process.cwd(), 'sheet_config.json');

// Helper to safely read backup leads (handles deleted or corrupted files)
function readBackupLeads(): any[] {
  try {
    if (!fs.existsSync(BACKUP_FILE_PATH)) {
      fs.writeFileSync(BACKUP_FILE_PATH, JSON.stringify([], null, 2));
      return [];
    }
    const fileContent = fs.readFileSync(BACKUP_FILE_PATH, 'utf-8');
    if (!fileContent.trim()) {
      return [];
    }
    return JSON.parse(fileContent);
  } catch (error) {
    console.error('Error reading/initializing BACKUP_FILE_PATH:', error);
    // If JSON parsing failed, reset the file to prevent continuous errors
    try {
      fs.writeFileSync(BACKUP_FILE_PATH, JSON.stringify([], null, 2));
    } catch (writeErr) {
      console.error('Failed to reset backup file:', writeErr);
    }
    return [];
  }
}

// Helper to safely write backup leads
function writeBackupLeads(leads: any[]): void {
  try {
    fs.writeFileSync(BACKUP_FILE_PATH, JSON.stringify(leads, null, 2));
  } catch (error) {
    console.error('Error writing to BACKUP_FILE_PATH:', error);
  }
}

// Get active spreadsheet ID
function getActiveSpreadsheetId(): string {
  try {
    if (fs.existsSync(CONFIG_FILE_PATH)) {
      const config = JSON.parse(fs.readFileSync(CONFIG_FILE_PATH, 'utf-8'));
      if (config && config.spreadsheetId) {
        return config.spreadsheetId;
      }
    }
  } catch (error) {
    console.error('Error reading sheet_config.json:', error);
  }
  return process.env.GOOGLE_SPREADSHEET_ID || '';
}

// Get active spreadsheet URL
function getActiveSpreadsheetUrl(): string {
  try {
    if (fs.existsSync(CONFIG_FILE_PATH)) {
      const config = JSON.parse(fs.readFileSync(CONFIG_FILE_PATH, 'utf-8'));
      if (config && config.url) {
        return config.url;
      }
    }
  } catch (error) {
    console.error('Error reading sheet_config.json:', error);
  }
  const defaultId = process.env.GOOGLE_SPREADSHEET_ID;
  if (defaultId) {
    return `https://docs.google.com/spreadsheets/d/${defaultId}/edit`;
  }
  return '';
}

// Get active webhook URL
function getActiveWebhookUrl(): string {
  try {
    if (fs.existsSync(CONFIG_FILE_PATH)) {
      const config = JSON.parse(fs.readFileSync(CONFIG_FILE_PATH, 'utf-8'));
      if (config && config.webhookUrl) {
        return config.webhookUrl;
      }
    }
  } catch (error) {
    console.error('Error reading sheet_config.json for webhookUrl:', error);
  }
  return process.env.GOOGLE_SHEETS_WEBHOOK_URL || 'https://script.google.com/macros/s/AKfycbwGEUNdoHwwxheyn88UQTJj5xG487Mvu0PfsKpoVaJjgMkuPnmoSQchCir-EMDqXQH7LQ/exec';
}

// Extract spreadsheet ID from Google Sheet URL
function extractSpreadsheetId(urlOrId: string): string | null {
  if (!urlOrId || !urlOrId.trim()) return null;
  const trimmed = urlOrId.trim();
  
  const sheetUrlRegex = /\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/;
  const match = trimmed.match(sheetUrlRegex);
  if (match && match[1]) {
    return match[1];
  }
  
  if (/^[a-zA-Z0-9-_]{15,100}$/.test(trimmed)) {
    return trimmed;
  }
  
  return null;
}

// Columns definition in order
const COLUMNS = [
  'Lead ID',
  'Submission Date',
  'Submission Time',
  'Full Name',
  'Company Name',
  'Work Email',
  'Phone Number',
  'Country',
  'Service(s) Needed',
  'Industry',
  'Company Size',
  'Estimated Budget',
  'Currency',
  'Project Timeline',
  'Project Description',
  'Preferred Contact Method',
  'Website URL',
  'UTM Source',
  'UTM Medium',
  'UTM Campaign',
  'IP Address',
  'Status',
  'Assigned To',
  'Notes'
];

// Helper to get Google Sheets API instance
function getSheetsClient() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  let privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY;

  if (!email || !privateKey) {
    return null;
  }

  // Handle newline formatting in private key
  if (privateKey.includes('\\n')) {
    privateKey = privateKey.replace(/\\n/g, '\n');
  }

  try {
    const auth = new google.auth.JWT({
      email,
      key: privateKey,
      scopes: ['https://www.googleapis.com/auth/spreadsheets']
    });
    return google.sheets({ version: 'v4', auth });
  } catch (error) {
    console.error('Error creating Google Sheets client:', error);
    return null;
  }
}

// Supabase Configuration Helpers
function getSupabaseUrl(): string {
  try {
    if (fs.existsSync(CONFIG_FILE_PATH)) {
      const config = JSON.parse(fs.readFileSync(CONFIG_FILE_PATH, 'utf-8'));
      if (config && config.supabaseUrl) {
        return config.supabaseUrl;
      }
    }
  } catch (error) {
    console.error('Error reading sheet_config.json for supabaseUrl:', error);
  }
  return process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '';
}

function getSupabaseKey(): string {
  try {
    if (fs.existsSync(CONFIG_FILE_PATH)) {
      const config = JSON.parse(fs.readFileSync(CONFIG_FILE_PATH, 'utf-8'));
      if (config && config.supabaseKey) {
        return config.supabaseKey;
      }
    }
  } catch (error) {
    console.error('Error reading sheet_config.json for supabaseKey:', error);
  }
  return process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_SECRET_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';
}

let supabaseClient: any = null;
let lastSupabaseUrl = '';
let lastSupabaseKey = '';

function getSupabaseClient() {
  const url = getSupabaseUrl();
  const key = getSupabaseKey();

  if (!url || !key) {
    return null;
  }

  if (supabaseClient && url === lastSupabaseUrl && key === lastSupabaseKey) {
    return supabaseClient;
  }

  try {
    supabaseClient = createClient(url, key);
    lastSupabaseUrl = url;
    lastSupabaseKey = key;
    return supabaseClient;
  } catch (error) {
    console.error('Error creating Supabase client:', error);
    return null;
  }
}

// Helper to get dynamic sequential Lead ID
async function getNextLeadId(sheetsClient: any, spreadsheetId: string | undefined): Promise<string> {
  let nextNum = 1;

  // 1. Try to read from Google Sheet first to check row count
  if (sheetsClient && spreadsheetId) {
    try {
      const response = await sheetsClient.spreadsheets.values.get({
        spreadsheetId,
        range: 'A:A',
      });
      const rows = response.data.values;
      if (rows && rows.length > 1) {
        // Exclude header row from counting
        nextNum = rows.length;
      }
    } catch (error) {
      console.warn('Could not fetch row count from Google Sheets for Lead ID generation. Using local backup file counter.', error);
      // Fallback to local backup counting
      const backupLeads = readBackupLeads();
      if (backupLeads.length > 0) {
        nextNum = backupLeads.length + 1;
      }
    }
  } else {
    // 2. No sheets client, read from local backup file
    const backupLeads = readBackupLeads();
    if (backupLeads.length > 0) {
      nextNum = backupLeads.length + 1;
    }
  }

  return `ZAI-${String(nextNum).padStart(6, '0')}`;
}

// GET /api/sheets-config
app.get('/api/sheets-config', async (req, res) => {
  try {
    const spreadsheetId = getActiveSpreadsheetId();
    const url = getActiveSpreadsheetUrl();
    const webhookUrl = getActiveWebhookUrl();
    const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || '';
    const isServiceAccountConfigured = !!(process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL && process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY);
    
    let isConnected = false;
    let sheetTitle = '';
    let errorMessage = '';
    
    if (isServiceAccountConfigured && spreadsheetId) {
      const sheetsClient = getSheetsClient();
      if (sheetsClient) {
        try {
          const response = await sheetsClient.spreadsheets.get({
            spreadsheetId
          });
          sheetTitle = response.data.properties?.title || 'Untitled Spreadsheet';
          isConnected = true;
        } catch (err: any) {
          errorMessage = err.message || 'Could not access spreadsheet';
        }
      } else {
        errorMessage = 'Failed to initialize sheets client.';
      }
    } else {
      errorMessage = !isServiceAccountConfigured 
        ? 'Service Account email/key is missing in server environment variables.' 
        : 'Spreadsheet URL/ID is not configured yet.';
    }
    
    return res.json({
      spreadsheetId,
      url,
      webhookUrl,
      serviceAccountEmail: email,
      isServiceAccountConfigured,
      isConnected,
      sheetTitle,
      errorMessage
    });
  } catch (error: any) {
    console.error('Error fetching sheets config:', error);
    return res.status(500).json({ error: 'Failed to fetch sheets configuration.' });
  }
});

// POST /api/sheets-config
app.post('/api/sheets-config', async (req, res) => {
  try {
    const { url, webhookUrl } = req.body;
    
    let configData: any = {};
    if (fs.existsSync(CONFIG_FILE_PATH)) {
      try {
        configData = JSON.parse(fs.readFileSync(CONFIG_FILE_PATH, 'utf-8'));
      } catch (e) {}
    }
    
    if (url !== undefined) {
      if (!url || !url.trim()) {
        configData.spreadsheetId = '';
        configData.url = '';
      } else {
        const spreadsheetId = extractSpreadsheetId(url);
        if (!spreadsheetId) {
          return res.status(400).json({ error: 'Invalid Google Sheets URL or ID format.' });
        }
        const fullUrl = url.includes('docs.google.com') 
          ? url.trim() 
          : `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`;
          
        configData.spreadsheetId = spreadsheetId;
        configData.url = fullUrl;
      }
    }
    
    if (webhookUrl !== undefined) {
      const trimmedWebhook = webhookUrl.trim();
      if (trimmedWebhook) {
        try {
          const testRes = await fetch(trimmedWebhook, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              leadId: 'TEST-PING',
              submissionDate: new Date().toISOString().split('T')[0],
              submissionTime: new Date().toTimeString().split(' ')[0],
              fullName: 'Test Ping Connection',
              workEmail: 'ping@test.com',
              phoneNumber: '0000000000',
              country: 'Test',
              servicesNeeded: 'Test',
              status: 'Test Connection'
            })
          });
          
          if (testRes.status === 401 || testRes.status === 403) {
            return res.status(400).json({
              error: 'Web App Verification Failed: Google Apps Script returned a 401/403 Unauthorized error. In your Google Sheets Apps Script under "Deploy -> New Deployment", ensure "Execute as" is set to "Me" (your-email) and "Who has access" is set to "Anyone".'
            });
          }
          
          const bodyText = await testRes.text();
          if (bodyText.includes('unable to open the file') || bodyText.includes('Page not found') || bodyText.includes('Drive') || testRes.status === 404) {
            return res.status(400).json({
              error: 'Web App Verification Failed (Page Not Found / Access Denied): Google Sheets access error. Make sure your Apps Script Web App is deployed with "Execute as" set to "Me" (your-email) and "Who has access" set to "Anyone".'
            });
          }
        } catch (err: any) {
          console.warn('Could not verify webhook url during config:', err.message || err);
        }
      }
      configData.webhookUrl = trimmedWebhook;
    }
    
    configData.updatedAt = new Date().toISOString();
    fs.writeFileSync(CONFIG_FILE_PATH, JSON.stringify(configData, null, 2));
    
    const spreadsheetId = configData.spreadsheetId || '';
    const activeUrl = configData.url || '';
    const activeWebhookUrl = configData.webhookUrl || '';
    
    const sheetsClient = getSheetsClient();
    const isServiceAccountConfigured = !!(process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL && process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY);
    let isConnected = false;
    let sheetTitle = '';
    let errorMessage = '';
    
    if (isServiceAccountConfigured && sheetsClient && spreadsheetId) {
      try {
        const response = await sheetsClient.spreadsheets.get({
          spreadsheetId
        });
        sheetTitle = response.data.properties?.title || 'Untitled Spreadsheet';
        isConnected = true;
      } catch (err: any) {
        errorMessage = err.message || 'Could not access sheet. Make sure you shared it with the Service Account email.';
      }
    }
    
    return res.json({
      success: true,
      spreadsheetId,
      url: activeUrl,
      webhookUrl: activeWebhookUrl,
      isConnected,
      sheetTitle,
      errorMessage,
      serviceAccountEmail: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || ''
    });
  } catch (error: any) {
    console.error('Error updating sheets config:', error);
    return res.status(500).json({ error: 'Failed to save sheet configuration.' });
  }
});

// GET /api/leads - Fetch locally saved backup leads for manual export
app.get('/api/leads', (req, res) => {
  try {
    const leads = readBackupLeads();
    return res.json(leads);
  } catch (error) {
    console.error('Error fetching backup leads:', error);
    return res.status(500).json({ error: 'Failed to retrieve leads.' });
  }
});

// GET /api/supabase-config - Fetch current Supabase configurations
app.get('/api/supabase-config', (req, res) => {
  try {
    const url = getSupabaseUrl();
    const key = getSupabaseKey();
    return res.json({
      supabaseUrl: url,
      supabaseKey: key ? '••••••••••••••••' : '',
      hasConfig: !!(url && key)
    });
  } catch (error) {
    console.error('Error fetching Supabase config:', error);
    return res.status(500).json({ error: 'Failed to retrieve Supabase configuration.' });
  }
});

// POST /api/supabase-config - Save new Supabase configurations
app.post('/api/supabase-config', (req, res) => {
  try {
    const { supabaseUrl, supabaseKey } = req.body;
    
    let configData: any = {};
    if (fs.existsSync(CONFIG_FILE_PATH)) {
      try {
        configData = JSON.parse(fs.readFileSync(CONFIG_FILE_PATH, 'utf-8'));
      } catch (e) {}
    }
    
    if (supabaseUrl !== undefined) {
      configData.supabaseUrl = supabaseUrl.trim();
    }
    if (supabaseKey !== undefined) {
      configData.supabaseKey = supabaseKey.trim();
    }
    
    configData.updatedAt = new Date().toISOString();
    fs.writeFileSync(CONFIG_FILE_PATH, JSON.stringify(configData, null, 2));
    
    return res.json({
      success: true,
      supabaseUrl: configData.supabaseUrl || '',
      hasConfig: !!(configData.supabaseUrl && configData.supabaseKey)
    });
  } catch (error) {
    console.error('Error saving Supabase config:', error);
    return res.status(500).json({ error: 'Failed to save Supabase configuration.' });
  }
});

// GET /api/supabase-status - Check connection status to Supabase leads table
app.get('/api/supabase-status', async (req, res) => {
  try {
    const url = getSupabaseUrl();
    const key = getSupabaseKey();
    const hasConfig = !!(url && key);
    
    let isConnected = false;
    let errorMessage = '';
    
    if (hasConfig) {
      const supabase = getSupabaseClient();
      if (supabase) {
        try {
          // Check if table exists or if we can connect
          const { data, error, status, statusText } = await supabase
            .from('leads')
            .select('count', { count: 'exact', head: true })
            .limit(1) as any;
            
          if (error || (status && status >= 400)) {
            // PGRST116 means column mismatch, or 42P01 means relation does not exist
            if (error && (error.code === 'PGRST116' || error.message?.includes('does not exist') || error.code === '42P01')) {
              isConnected = true; // Connection works (since we authenticated successfully), but table is missing
              errorMessage = 'Connected to Supabase, but the "leads" table does not exist yet. Please run the SQL setup script below.';
            } else if (status === 401 || statusText === 'Unauthorized' || (error && error.message?.includes('Invalid API key'))) {
              errorMessage = 'Invalid API Key or authentication failed. Please double check your Supabase Project URL and API Key / Secret Key.';
            } else {
              errorMessage = (error && error.message) || statusText || `Supabase error (status ${status || 'unknown'})`;
            }
          } else {
            isConnected = true;
          }
        } catch (err: any) {
          errorMessage = err.message || 'Failed to connect to Supabase';
        }
      } else {
        errorMessage = 'Failed to initialize Supabase client.';
      }
    } else {
      errorMessage = 'Supabase URL or API Key is missing. Configure it below.';
    }
    
    return res.json({
      hasConfig,
      isConnected,
      errorMessage,
      supabaseUrl: url || ''
    });
  } catch (error: any) {
    console.error('Error checking Supabase status:', error);
    return res.status(500).json({ error: 'Failed to check Supabase status.' });
  }
});

// API endpoint for lead submission
app.post('/api/submit-lead', async (req, res) => {
  try {
    const {
      name,
      company,
      email,
      phone,
      country,
      services,
      companySize,
      budget, // Budget string (with format, will be stripped for numbers only)
      currency,
      timeline,
      description,
      contactMethod,
      website,
      industry,
      utmSource,
      utmMedium,
      utmCampaign
    } = req.body;

    // Server-side validation
    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Full Name is required.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return res.status(400).json({ error: 'A valid Work Email is required.' });
    }

    if (!phone || !phone.trim()) {
      return res.status(400).json({ error: 'Phone Number is required.' });
    }

    if (!country || !country.trim()) {
      return res.status(400).json({ error: 'Country/Region is required.' });
    }

    if (!services || !Array.isArray(services) || services.length === 0) {
      return res.status(400).json({ error: 'Please select at least one service.' });
    }

    if (!budget || !budget.trim()) {
      return res.status(400).json({ error: 'Budget is required.' });
    }

    // Capture dynamic system metadata
    const now = new Date();
    // Format YYYY-MM-DD
    const submissionDate = now.toISOString().split('T')[0];
    // Format HH:MM:SS
    const submissionTime = now.toTimeString().split(' ')[0];

    // Format IP address
    const ipAddress = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1';

    // Format budget to numbers only (e.g. "$12,000" -> "12000")
    const cleanBudgetNumOnly = budget.replace(/\D/g, '');

    // Comma-separated services
    const commaSeparatedServices = services.join(', ');

    // Init Sheets Client
    const sheetsClient = getSheetsClient();
    const spreadsheetId = getActiveSpreadsheetId();

    // Generate unique Lead ID
    const leadId = await getNextLeadId(sheetsClient, spreadsheetId);

    // Formatted payload object representing a clean schema row
    const leadDataObj = {
      leadId,
      submissionDate,
      submissionTime,
      fullName: name,
      companyName: company || 'N/A',
      workEmail: email,
      phoneNumber: phone,
      country,
      servicesNeeded: commaSeparatedServices,
      industry: industry || 'N/A',
      companySize: companySize || 'N/A',
      estimatedBudget: cleanBudgetNumOnly,
      currency: currency || 'USD',
      projectTimeline: timeline || 'N/A',
      projectDescription: description || '',
      preferredContactMethod: contactMethod || 'Google Meet',
      websiteUrl: website || 'N/A',
      utmSource: utmSource || '',
      utmMedium: utmMedium || '',
      utmCampaign: utmCampaign || '',
      ipAddress,
      status: 'New Lead',
      assignedTo: '',
      notes: ''
    };

    // Row representation array matching column order exactly
    const rowValues = [
      leadDataObj.leadId,
      leadDataObj.submissionDate,
      leadDataObj.submissionTime,
      leadDataObj.fullName,
      leadDataObj.companyName,
      leadDataObj.workEmail,
      leadDataObj.phoneNumber,
      leadDataObj.country,
      leadDataObj.servicesNeeded,
      leadDataObj.industry,
      leadDataObj.companySize,
      leadDataObj.estimatedBudget,
      leadDataObj.currency,
      leadDataObj.projectTimeline,
      leadDataObj.projectDescription,
      leadDataObj.preferredContactMethod,
      leadDataObj.websiteUrl,
      leadDataObj.utmSource,
      leadDataObj.utmMedium,
      leadDataObj.utmCampaign,
      leadDataObj.ipAddress,
      leadDataObj.status,
      leadDataObj.assignedTo,
      leadDataObj.notes
    ];

    // Log the submission
    console.log(`[Lead Capture Success] Generated ${leadId} for ${name} (${company || 'No Company'})`);

    // Write to Local Backup Database File
    try {
      const backupLeads = readBackupLeads();
      backupLeads.push(leadDataObj);
      writeBackupLeads(backupLeads);
    } catch (e) {
      console.error('Error writing to local backup file:', e);
    }

    // State of API integrations
    let sheetsSaved = false;
    let webhookSaved = false;
    let supabaseSaved = false;
    let sheetsErrorMsg = null;
    let supabaseErrorMsg = null;

    // OPTION 1: Append to Google Sheet directly using Google Sheets API
    if (sheetsClient && spreadsheetId) {
      try {
        // Ensure sheet exists and has headers if empty
        const metadata = await sheetsClient.spreadsheets.values.get({
          spreadsheetId,
          range: 'A1:X1',
        });

        // If the sheet is empty, write headers
        if (!metadata.data.values || metadata.data.values.length === 0) {
          await sheetsClient.spreadsheets.values.update({
            spreadsheetId,
            range: 'A1:X1',
            valueInputOption: 'RAW',
            requestBody: {
              values: [COLUMNS],
            },
          });
          console.log('[Google Sheets] Wrote column headers to brand new spreadsheet.');
        }

        // Append the lead row (never overwrites existing rows)
        await sheetsClient.spreadsheets.values.append({
          spreadsheetId,
          range: 'A:X',
          valueInputOption: 'RAW',
          insertDataOption: 'INSERT_ROWS',
          requestBody: {
            values: [rowValues],
          },
        });

        console.log(`[Google Sheets] Successfully appended row for Lead ${leadId}`);
        sheetsSaved = true;
      } catch (error: any) {
        console.error('[Google Sheets Error] Failed to append row:', error.message || error);
        sheetsErrorMsg = error.message || 'Unknown Google Sheets API Error';
      }
    } else {
      console.warn('[Google Sheets] Missing server configuration (SPREADSHEET_ID or service account key). Skipped direct API write.');
      sheetsErrorMsg = 'Google Sheets direct API not configured (Check server secrets).';
    }

    // OPTION 2: Webhook / Google Apps Script Web App fallback
    const webhookUrl = getActiveWebhookUrl();
    if (webhookUrl) {
      try {
        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(leadDataObj)
        });

        if (response.ok) {
          console.log(`[Webhook / Apps Script] Posted lead payload to webhook URL.`);
          webhookSaved = true;
        } else {
          console.error(`[Webhook Error] Webhook responded with status: ${response.status}`);
        }
      } catch (error) {
        console.error('[Webhook Error] Failed to dispatch webhook payload:', error);
      }
    }

    // OPTION 3: Supabase leads table insert
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const snakeCasePayload = {
          lead_id: leadId,
          submission_date: submissionDate,
          submission_time: submissionTime,
          full_name: name,
          company_name: company || 'N/A',
          work_email: email,
          phone_number: phone,
          country,
          services_needed: commaSeparatedServices,
          industry: industry || 'N/A',
          company_size: companySize || 'N/A',
          estimated_budget: cleanBudgetNumOnly,
          currency: currency || 'USD',
          project_timeline: timeline || 'N/A',
          project_description: description || '',
          preferred_contact_method: contactMethod || 'Google Meet',
          website_url: website || 'N/A',
          utm_source: utmSource || '',
          utm_medium: utmMedium || '',
          utm_campaign: utmCampaign || '',
          ip_address: ipAddress,
          status: 'New Lead'
        };

        const camelCasePayload = {
          leadId,
          submissionDate,
          submissionTime,
          fullName: name,
          companyName: company || 'N/A',
          workEmail: email,
          phoneNumber: phone,
          country,
          servicesNeeded: commaSeparatedServices,
          industry: industry || 'N/A',
          companySize: companySize || 'N/A',
          estimatedBudget: cleanBudgetNumOnly,
          currency: currency || 'USD',
          projectTimeline: timeline || 'N/A',
          projectDescription: description || '',
          preferredContactMethod: contactMethod || 'Google Meet',
          websiteUrl: website || 'N/A',
          utmSource: utmSource || '',
          utmMedium: utmMedium || '',
          utmCampaign: utmCampaign || '',
          ipAddress,
          status: 'New Lead'
        };

        // Try snake_case first (PostgreSQL standard)
        console.log(`[Supabase] Attempting insert with standard snake_case column names...`);
        let { data: sData, error: sErr } = await supabase
          .from('leads')
          .insert([snakeCasePayload]);

        // If it fails with a missing column/property error, try camelCase fallback
        if (sErr && (sErr.message?.includes('column') || sErr.code === 'PGRST111' || sErr.message?.includes('schema cache'))) {
          console.warn('[Supabase] snake_case insert failed/unsupported. Retrying with camelCase column names fallback...');
          const fallbackResult = await supabase
            .from('leads')
            .insert([camelCasePayload]);
          sData = fallbackResult.data;
          sErr = fallbackResult.error;
        }

        if (sErr) {
          console.error('[Supabase Error] Failed to insert lead:', sErr.message || sErr);
          supabaseErrorMsg = sErr.message || 'Unknown Supabase Insert Error';
        } else {
          console.log(`[Supabase] Successfully inserted row for Lead ${leadId}`);
          supabaseSaved = true;
        }
      } catch (err: any) {
        console.error('[Supabase Error] Failed to execute insert:', err.message || err);
        supabaseErrorMsg = err.message || 'Unknown Supabase Runtime Error';
      }
    }

    // Return status to client
    return res.json({
      success: true,
      leadId,
      integrations: {
        googleSheets: sheetsSaved,
        webhook: webhookSaved,
        supabase: supabaseSaved,
        localBackup: true
      },
      errorDetails: sheetsSaved ? null : sheetsErrorMsg,
      supabaseError: supabaseSaved ? null : supabaseErrorMsg
    });

  } catch (error: any) {
    console.error('[Internal Submit Error]', error);
    return res.status(500).json({ error: 'Internal Server Error. Please try again later.' });
  }
});

// Serve static build or proxy Vite dev server
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('[Dev mode] Vite middleware mounted.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('[Prod mode] Serving compiled client static files.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Zentrix AI Full-Stack Server listening on http://localhost:${PORT}`);
  });
}

// Only start standalone HTTP server if not running in a serverless environment (like Vercel)
if (!process.env.VERCEL) {
  startServer();
}

export default app;
