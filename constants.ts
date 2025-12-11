import { NavItem, BlogPost, Service, SocialLink, FooterLink } from './types';
import { FacebookIcon, TwitterIcon, LinkedInIcon } from './components/SocialShareButtons';

export const PHONE_NUMBER = '+1 (510)-370-1986';
export const DISPLAY_PHONE_NUMBER = '+1 (510) 370-1986';
export const COMPANY_NAME = 'Piriform CCleaner Live Assistance';
export const COMPANY_ADDRESS = '123 Support Lane, Suite 100, Anytown, USA 12345';
export const EMAIL_ADDRESS = 'support@ccleanerlive.com';

export const NAV_ITEMS: NavItem[] = [
  {
    name: 'Home',
    path: '/',
    metaTitle: 'Piriform CCleaner Live Assistance - Get Instant Support',
    metaDescription: `Having trouble with CCleaner? Call us now at ${DISPLAY_PHONE_NUMBER} for instant support with Windows 10, Windows 11, and more.`,
  },
  {
    name: 'About',
    path: '/about',
    metaTitle: 'About Us - Piriform CCleaner Live Assistance',
    metaDescription: `Learn about ${COMPANY_NAME}'s mission to provide expert support for all your CCleaner issues. Call us at ${DISPLAY_PHONE_NUMBER}.`,
  },
  {
    name: 'Contact',
    path: '/contact',
    metaTitle: 'Contact Us - Piriform CCleaner Live Assistance',
    metaDescription: `Reach out to ${COMPANY_NAME} for support. Fill our contact form or call us directly at ${DISPLAY_PHONE_NUMBER} for CCleaner help.`,
  },
  {
    name: 'Services',
    path: '/services',
    metaTitle: 'Our Services - Piriform CCleaner Live Assistance',
    metaDescription: `Explore the comprehensive support services offered by ${COMPANY_NAME} for all CCleaner-related problems. Call ${DISPLAY_PHONE_NUMBER}.`,
  },
  {
    name: 'Blog',
    path: '/blog',
    metaTitle: 'CCleaner Blog - Tips, Fixes & FAQs | Piriform CCleaner Live Assistance',
    metaDescription: `Stay updated with the latest tips, fixes, and FAQs for CCleaner issues. Find solutions and call ${DISPLAY_PHONE_NUMBER} for more help.`,
  },
];

export const COMMON_PROBLEMS: string[] = [
  'CCleaner for Windows 10 issues',
  'CCleaner not working on Windows 11',
  'CCleaner not responding',
  'CCleaner not updating drivers',
  'CCleaner freezing the computer',
  'CCleaner free trial issues',
  'General problems users search for related to CCleaner',
];

export const SERVICE_DETAILS: Service[] = [
  {
    title: 'Windows Compatibility Support',
    description: 'Expert assistance for CCleaner issues on Windows 10 and Windows 11, ensuring smooth operation and optimal performance.',
  },
  {
    title: 'Troubleshooting & Fixes',
    description: 'Dedicated support for CCleaner not responding, freezing, or crashing. Our technicians provide quick and effective solutions.',
  },
  {
    title: 'Driver Update Assistance',
    description: 'Help with CCleaner driver updater problems, including installation, updates, and resolving conflicts to keep your system optimized.',
  },
  {
    title: 'Free Trial & Subscription Help',
    description: 'Guidance and troubleshooting for CCleaner free trial issues, activation problems, and subscription management queries.',
  },
  {
    title: 'Performance Optimization',
    description: 'Personalized advice and support to maximize CCleaner’s effectiveness, improving your PC’s speed and stability.',
  },
  {
    title: 'General CCleaner Queries',
    description: 'Comprehensive support for any other CCleaner-related questions or concerns you may have, big or small.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    slug: 'ccleaner-windows-10-issues',
    title: 'Fixing CCleaner for Windows 10 Issues: A Complete Guide',
    metaTitle: `Fix CCleaner for Windows 10 Issues - Piriform CCleaner Tool | Call ${DISPLAY_PHONE_NUMBER}`,
    metaDescription: `Facing CCleaner issues on Windows 10? Get expert solutions and troubleshooting tips. Call us at ${DISPLAY_PHONE_NUMBER} for immediate support!`,
    content: `
      <h2>Experiencing CCleaner problems on Windows 10?</h2>
      <p>Many users encounter various issues with CCleaner on Windows 10, ranging from installation errors to functionality glitches. This guide aims to help you troubleshoot and resolve common problems, ensuring your system remains clean and optimized.</p>
      
      <h3>Common Windows 10 CCleaner Issues:</h3>
      <ul>
        <li>CCleaner not launching or crashing</li>
        <li>Failure to clean specific areas (e.g., browser cache)</li>
        <li>Compatibility issues after Windows updates</li>
        <li>Slow performance or freezing during scans</li>
      </ul>

      <h3>Troubleshooting Steps:</h3>
      <ol>
        <li><strong>Update CCleaner:</strong> Ensure you are running the latest version. Older versions may have compatibility issues with newer Windows 10 builds.</li>
        <li><strong>Run as Administrator:</strong> Right-click the CCleaner icon and select "Run as administrator" to give it the necessary permissions.</li>
        <li><strong>Check for Conflicts:</strong> Temporarily disable your antivirus or other system optimization tools to see if they are interfering with CCleaner.</li>
        <li><strong>Reinstall CCleaner:</strong> If problems persist, a clean reinstallation can often resolve corrupted files or incorrect settings.</li>
      </ol>

      <p>If these steps don't resolve your issues, our expert technicians are ready to help. Don't hesitate to call our helpline for personalized assistance.</p>
      <p class="font-bold text-lg mt-4">For immediate support, call us at <a href="tel:${PHONE_NUMBER}" class="text-piriformGreen hover:underline">${DISPLAY_PHONE_NUMBER}</a>.</p>
    `,
    keywords: ['CCleaner Windows 10', 'CCleaner not working', 'CCleaner issues', 'CCleaner help'],
  },
  {
    id: '2',
    slug: 'ccleaner-not-working-windows-11',
    title: 'CCleaner Not Working on Windows 11? Here’s What to Do',
    metaTitle: `CCleaner Not Working on Windows 11? Get Help | Call ${DISPLAY_PHONE_NUMBER}`,
    metaDescription: `Having CCleaner issues on Windows 11? Find solutions and troubleshooting tips here. Contact us at ${DISPLAY_PHONE_NUMBER} for expert assistance.`,
    content: `
      <h2>Troubleshooting CCleaner on Windows 11</h2>
      <p>Windows 11 brought many changes, and sometimes these can affect how applications like CCleaner perform. If you're finding that CCleaner isn't working as expected on your Windows 11 machine, you're not alone. Here are some common problems and their solutions.</p>

      <h3>Typical Windows 11 Related Issues:</h3>
      <ul>
        <li>CCleaner fails to start or crashes upon opening.</li>
        <li>Inability to clean new features introduced in Windows 11.</li>
        <li>Driver Updater not functioning correctly.</li>
        <li>System instability after using CCleaner.</li>
      </ul>

      <h3>Solutions to Try:</h3>
      <ol>
        <li><strong>Verify Compatibility:</strong> Ensure your CCleaner version officially supports Windows 11. Piriform regularly updates CCleaner for new OS versions.</li>
        <li><strong>Check User Account Control (UAC):</strong> Sometimes UAC settings can interfere. Try running CCleaner with elevated privileges.</li>
        <li><strong>Windows Defender Exclusion:</strong> Add CCleaner to your Windows Defender exclusions list to prevent it from being flagged incorrectly.</li>
        <li><strong>Perform a Clean Boot:</strong> A clean boot can help identify if other startup programs are conflicting with CCleaner.</li>
      </ol>

      <p>If you've tried these steps and CCleaner still isn't working right on Windows 11, our team is standing by to provide expert, personalized support. Give us a call!</p>
      <p class="font-bold text-lg mt-4">Get direct help by calling <a href="tel:${PHONE_NUMBER}" class="text-piriformGreen hover:underline">${DISPLAY_PHONE_NUMBER}</a> today!</p>
    `,
    keywords: ['CCleaner Windows 11', 'CCleaner not working', 'Windows 11 issues', 'CCleaner support'],
  },
  {
    id: '3',
    slug: 'ccleaner-freezing-computer',
    title: 'Is CCleaner Freezing Your Computer? Fixes and Prevention',
    metaTitle: `CCleaner Freezing Computer? Solutions Here | Call ${DISPLAY_PHONE_NUMBER}`,
    metaDescription: `Learn why CCleaner might be freezing your computer and how to fix it. Get expert troubleshooting by calling ${DISPLAY_PHONE_NUMBER}.`,
    content: `
      <h2>Why is CCleaner Freezing My Computer?</h2>
      <p>While CCleaner is designed to improve PC performance, in rare cases, it can cause your computer to freeze or become unresponsive. This can be frustrating, but often, the cause is identifiable and fixable. Here’s a look at common reasons and solutions.</p>

      <h3>Potential Causes for Freezing:</h3>
      <ul>
        <li><strong>Resource Contention:</strong> CCleaner can be resource-intensive during deep scans or large cleaning operations, especially on older systems.</li>
        <li><strong>Corrupted Installation:</strong> A corrupted CCleaner installation can lead to erratic behavior, including freezes.</li>
        <li><strong>Driver Issues:</strong> If CCleaner is interacting with system drivers (e.g., through its Driver Updater), outdated or incompatible drivers can cause instability.</li>
        <li><strong>Malware Interference:</strong> In some cases, malware might interfere with CCleaner's operation, leading to system freezes.</li>
      </ul>

      <h3>Steps to Resolve Freezing:</h3>
      <ol>
        <li><strong>Run in Safe Mode:</strong> Try running CCleaner in Windows Safe Mode to rule out third-party software conflicts.</li>
        <li><strong>Adjust Cleaning Options:</strong> Deselect intensive cleaning options initially and gradually add them back to identify the culprit.</li>
        <li><strong>Check System Health:</strong> Perform a disk check and memory diagnostic to ensure your hardware isn't the underlying cause.</li>
        <li><strong>Consult Event Viewer:</strong> Windows Event Viewer can provide clues about what processes are failing when your computer freezes.</li>
      </ol>

      <p>System freezes can indicate deeper issues. If you're struggling to diagnose or fix the problem, our technicians are available to provide in-depth analysis and resolution.</p>
      <p class="font-bold text-lg mt-4">For personalized assistance, call us at <a href="tel:${PHONE_NUMBER}" class="text-piriformGreen hover:underline">${DISPLAY_PHONE_NUMBER}</a>.</p>
    `,
    keywords: ['CCleaner freezing', 'computer freezing', 'CCleaner troubleshooting', 'PC optimization help'],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'Facebook', url: 'https://facebook.com/ccleaner', icon: FacebookIcon },
  { name: 'Twitter', url: 'https://twitter.com/ccleaner', icon: TwitterIcon },
  { name: 'LinkedIn', url: 'https://linkedin.com/company/ccleaner', icon: LinkedInIcon },
];

export const FOOTER_SITEMAP_LINKS: FooterLink[] = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
  { name: 'Services', path: '/services' },
  { name: 'Blog', path: '/blog' },
];

export const FOOTER_LEGAL_LINKS: FooterLink[] = [
  { name: 'Privacy Policy', path: '/privacy-policy' }, // Placeholder paths
  { name: 'Terms of Service', path: '/terms-of-service' }, // Placeholder paths
];