# Architecture & Analysis Engine: Presentation Guide

This guide breaks down the flowchart you see on the screen into simple, explainable parts for your presentation.

## The Diagram
```mermaid
graph TD 
    A[Client] --> B[API Gateway] 
    B --> C{Analyzer Engine} 
    C --> D[File Sig] 
    C --> E[Metadata] 
    C --> F[Entropy]
    D --> G[Risk Score]
    E --> G
    F --> G
```

## Step-by-Step Explanation

### 1. A[Client] (The User)
*   **What it is:** The web browser (Frontend).
*   **What happens:** The user drags and drops an image. Does basic checks (like "Is this file too big?").
*   **Key Point:** "The client is the entry point. It handles user interaction but **never trusts the user input**."

### 2. B[API Gateway] (The Doorkeeper)
*   **What it is:** The Next.js API Route (`/api/scan`).
*   **What happens:** It receives the file upload. It acts as a buffer between the outside world and your analysis logic.
*   **Key Point:** "This is a stateless REST API endpoint. It receives the file stream and passes it to the core engine."

### 3. C{Analyzer Engine} (The Brain)
*   **What it is:** The central controller script in your backend.
*   **What happens:** It doesn't analyze the file itself. Instead, like a project manager, it sends the file to 3 different specialists (File Sig, Metadata, Entropy) at the same time parallel processing).
*   **Key Point:** "The Analyzer Engine orchestrates the forensic process. It runs multiple checks in parallel for speed."

### 4. D[File Sig] (The Identity Checker)
*   **Full Name:** File Signature / Magic Number Verification.
*   **The Job:** Checks if the file is lying about its identity.
*   **Example for Presentation:** "I simply check the first few bytes. If a file is named `image.jpg` but starts with the code for an `.exe` file, this module flags it immediately."

### 5. E[Metadata] (The Background Checker)
*   **Full Name:** EXIF / IPTC Metadata Parser.
*   **The Job:** Reads the hidden text inside an image.
*   **Example for Presentation:** "This reads the history of the image. It looks for suspicious `Software` tags (like 'HackerTool v1.0') or GPS coordinates that might pose a privacy risk."

### 6. F[Entropy] (The Math Expert)
*   **Full Name:** Pixel Entropy & Statistical Analysis.
*   **The Job:** Checks for hidden noise (Steganography).
*   **Example for Presentation:** "In simple terms, this measures randomness. A normal photo has patterns. An encrypted secret message hidden inside pixels looks like pure random noise. High randomness (Entropy) = High Suspicion."

### 7. G[Risk Score] (The Judge) (Implied in diagram)
*   **What happens:** All three modules (D, E, F) report back.
*   **The Logic:**
    *   File Sig Fail = **+40 Risk** (Critical)
    *   Metadata Fail = **+20 Risk** (Warning)
    *   Entropy Fail = **+10 Risk** (Suspicious)
*   **Output:** The final score (0-100) is sent back to the user.

## Summary Script for "Architecture Slide"
"Our architecture follows a modular, micro-service style pattern. The **Client** sends the image to our securely hosted **API Gateway**. From there, the **Analyzer Engine** splits the task into three parallel forensic threads:

1.  **File Signature Analysis** to catch spoofed extensions.
2.  **Metadata Inspection** to find hidden history.
3.  **Entropy Calculation** to detect steganography.

The results are aggregated into a single **Risk Score**, which is returned to the user in milliseconds."
