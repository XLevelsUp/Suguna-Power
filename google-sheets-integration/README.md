# Google Sheets Form Submission Scripts

This directory contains Google Apps Script solutions to automatically save form submissions to your Google Sheet:
**Spreadsheet ID:** `1l8suq0JGBgqNZuUZDcYX_8RpkAdyWvQq9AwhGtW6qx0`

There are two common ways to handle this depending on your requirements:
1. **Option A: Syncing a Google Form submission directly to the Spreadsheet** (If you are using an official Google Form).
2. **Option B: Submitting your website's custom HTML/React Form to the Spreadsheet** (If you want to save leads from your Next.js application).

---

## Option A: Google Form Submission Script

If you have created a standard Google Form and want to send its responses to the specific Google Sheet, follow these steps.

### Setup Instructions

1. Open your **Google Form** in your browser.
2. Click the **three vertical dots** (More menu) in the top-right corner.
3. Select **Script Editor** (this opens Google Apps Script).
4. Replace any existing code in the editor with the script below.
5. Click the **Save** (disk icon) button.
6. Click the **Triggers** icon (clock symbol) on the left sidebar.
7. Click **+ Add Trigger** (bottom right).
8. Configure the trigger settings:
   - **Choose which function to run:** `onFormSubmit`
   - **Choose which deployment should run:** `Head`
   - **Event source:** `From form`
   - **Event type:** `On form submit`
9. Click **Save**. You will be prompted to authorize permissions. Click "Advanced" and then "Go to ... (unsafe)" to grant access to your spreadsheets.

### Google Apps Script Code (`Code.gs`)

```javascript
/**
 * Google Apps Script for Google Forms
 * Appends form submission data to a specific Google Sheet.
 */
function onFormSubmit(e) {
  // Target Google Sheet ID
  var SPREADSHEET_ID = "1l8suq0JGBgqNZuUZDcYX_8RpkAdyWvQq9AwhGtW6qx0";
  
  try {
    // Open the spreadsheet
    var spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    
    // Get the first sheet (tab) of the spreadsheet
    var sheet = spreadsheet.getSheets()[0];
    
    // Retrieve form responses
    var formResponse = e.response;
    var itemResponses = formResponse.getItemResponses();
    
    // Prepare the row data starting with Timestamp and Email (if collected)
    var timestamp = formResponse.getTimestamp();
    var email = formResponse.getRespondentEmail() || "";
    
    var rowData = [timestamp];
    if (email) {
      rowData.push(email);
    }
    
    // Extract answers for each form question dynamically
    for (var i = 0; i < itemResponses.length; i++) {
      var itemResponse = itemResponses[i];
      var answer = itemResponse.getResponse();
      
      // If response is an array (like multiple checkboxes selected), join with commas
      if (Array.isArray(answer)) {
        rowData.push(answer.join(", "));
      } else {
        rowData.push(answer);
      }
    }
    
    // Append the row to the Google Sheet
    sheet.appendRow(rowData);
    Logger.log("Successfully wrote submission data: " + JSON.stringify(rowData));
    
  } catch (error) {
    Logger.log("Error writing submission data: " + error.toString());
  }
}
```

---

## Option B: Submit Website Form to Google Sheets (Web App Webhook)

If you want to modify your Next.js application (like `LeadCaptureForm.tsx`) to automatically capture the details submitted by users and save them directly in your Google Sheet, you can set up a Google Apps Script Web App.

### Setup Instructions

1. Go to [script.google.com](https://script.google.com) and create a **New Project**.
2. Replace the code in the editor with the **Web App Script** below.
3. Click the **Save** (disk icon) button.
4. Click **Deploy** > **New deployment** (top right).
5. Click the gear icon next to "Select type" and choose **Web app**.
6. Set the configuration details:
   - **Description:** `React Form Handler Webhook`
   - **Execute as:** `Me (your-email@gmail.com)`
   - **Who has access:** `Anyone` (This is critical so your React application can post to it without requiring a Google login).
7. Click **Deploy**.
8. Copy the **Web App URL** provided (it looks like `https://script.google.com/macros/s/.../exec`). You will use this in your frontend code.

### Google Apps Script Code (`doPost.gs`)

```javascript
/**
 * Google Apps Script Web App Webhook
 * Accepts POST requests containing JSON data and saves it to your Google Sheet.
 */
function doPost(e) {
  var SPREADSHEET_ID = "1l8suq0JGBgqNZuUZDcYX_8RpkAdyWvQq9AwhGtW6qx0";
  
  try {
    var sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];
    
    // Parse the incoming request payload (handles text/plain from no-cors requests)
    var data;
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter;
      }
    } else {
      data = e.parameter;
    }
    
    // Auto-create headers if the sheet is blank
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp", "Name", "Phone", "Requirement", "Message"]);
    }
    
    // Force phone numbers starting with '+' to be treated as text to prevent formula parse errors
    var phoneVal = data.phone ? data.phone.toString() : "";
    if (phoneVal.indexOf("+") === 0 || phoneVal.indexOf("=") === 0) {
      phoneVal = "'" + phoneVal;
    }
    
    // Map incoming JSON properties to the spreadsheet row
    var row = [
      new Date(), // Timestamp
      data.name || "",
      phoneVal,
      data.requirement || "",
      data.message || ""
    ];
    
    // Append the lead row
    sheet.appendRow(row);
    
    // Return a JSON response confirming success
    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Lead saved successfully to Google Sheet!"
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    // Return error message on failure
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Handle CORS Preflight (OPTIONS request) for API requests
 */
function doOptions(e) {
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.TEXT);
}
```

### Next.js Integration Example

You can modify your frontend code (such as [LeadCaptureForm.tsx](file:///c:/Users/deepi/OneDrive/Documents/GitHub/Suguna-Power/src/components/sections/LeadCaptureForm.tsx)) to send submissions to this Web App in the background while still opening the WhatsApp link:

```typescript
// Replace with the Web App URL generated when deploying your Apps Script
const GOOGLE_SCRIPT_WEB_APP_URL = "YOUR_DEPLOYED_WEB_APP_URL_HERE";

const onSubmit = async (data: LeadFormData) => {
  // 1. Send data to Google Sheets Web App in the background
  try {
    fetch(GOOGLE_SCRIPT_WEB_APP_URL, {
      method: "POST",
      mode: "no-cors", // Necessary for Google Script cross-origin POST requests
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
  } catch (error) {
    console.error("Failed to save to Google Sheets:", error);
  }

  // 2. Open WhatsApp for the user
  const msg = `Hello Suguna Power!\n\nName: ${data.name}\nPhone: ${data.phone}\nRequirement: ${data.requirement}\n${data.message ? `Details: ${data.message}` : ""}\n\nPlease share a quote.`;
  window.open(WHATSAPP_URL(msg), "_blank");
  reset();
};
```
