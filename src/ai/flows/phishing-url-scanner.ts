'use server';
/**
 * @fileOverview A Genkit flow for scanning URLs for phishing indicators and providing a risk score.
 *
 * - scanUrl - A function that handles the URL scanning process.
 * - PhishingUrlScannerInput - The input type for the scanUrl function.
 * - PhishingUrlScannerOutput - The return type for the scanUrl function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PhishingUrlScannerInputSchema = z.object({
  url: z.string().url().describe('The URL to be scanned for phishing indicators. Must be a valid URL.'),
});
export type PhishingUrlScannerInput = z.infer<typeof PhishingUrlScannerInputSchema>;

const PhishingUrlScannerOutputSchema = z.object({
  riskScore: z.number().min(0).max(100).describe('A risk score from 0 (very safe) to 100 (highly suspicious) indicating the likelihood of the URL being a phishing attempt.'),
  explanation: z.string().describe('A detailed explanation for the risk score, highlighting specific phishing indicators found or why the URL is deemed safe.'),
  phishingIndicators: z.array(z.string()).describe('A list of specific phishing indicators detected in the URL, if any.'),
});
export type PhishingUrlScannerOutput = z.infer<typeof PhishingUrlScannerOutputSchema>;

export async function scanUrl(input: PhishingUrlScannerInput): Promise<PhishingUrlScannerOutput> {
  return phishingUrlScannerFlow(input);
}

const phishingUrlScannerPrompt = ai.definePrompt({
  name: 'phishingUrlScannerPrompt',
  input: { schema: PhishingUrlScannerInputSchema },
  output: { schema: PhishingUrlScannerOutputSchema },
  prompt: `You are a highly skilled cybersecurity expert specializing in phishing detection. Your task is to analyze a given URL and determine its likelihood of being a phishing attempt.

Analyze the following URL for common phishing indicators, such as:
-   Typosquatting (e.g., "google.com" vs "gooogle.com" or character substitutions)
-   Suspicious Top-Level Domains (TLDs) (e.g., .xyz, .top, unusual country codes)
-   Lack of HTTPS (http:// instead of https://)
-   Suspicious subdomains or complex subdomain structures
-   Unusually long or obfuscated URLs
-   Use of IP addresses instead of domain names
-   Character homoglyphs (e.g., using Cyrillic 'a' instead of Latin 'a')
-   Brand impersonation (e.g., PayPal-login.info)

Based on your analysis, provide a 'riskScore' from 0 to 100, where 0 means the URL is very safe, and 100 means it is highly suspicious and likely a phishing attempt. Also, provide a 'detailedExplanation' justifying the score, mentioning any specific indicators found or the reasons for deeming it safe. Finally, list all 'phishingIndicators' detected in the URL as an array of strings.

URL to analyze: {{{url}}}`,
});

const phishingUrlScannerFlow = ai.defineFlow(
  {
    name: 'phishingUrlScannerFlow',
    inputSchema: PhishingUrlScannerInputSchema,
    outputSchema: PhishingUrlScannerOutputSchema,
  },
  async (input) => {
    const { output } = await phishingUrlScannerPrompt(input);
    return output!;
  },
);
