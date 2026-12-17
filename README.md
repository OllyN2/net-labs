# The Case of the Stolen Nice List

Holiday-themed, beginner-friendly network forensics labs. Students download six packet captures, investigate them in Wireshark, and type answers into this site, which checks them instantly.

- **Exhibit 0, The Cocoa Run:** guided demo (ARP, DNS, TCP, HTTP)
- **Exhibit 1, Who's in the Workshop?:** DHCP, ARP, DNS, MAC vendors, spotting a rogue device
- **Exhibit 2, Knock Knock:** ARP/ICMP sweep and a TCP SYN port scan
- **Exhibit 3, Naughty Passwords:** FTP brute force, cleartext credentials, file theft
- **Exhibit 4, Special Delivery:** SMTP phishing email and an HTTP malware download
- **Exhibit 5, Sleigh Bells Ring:** HTTP command-and-control beaconing and DNS exfiltration
- **Case Closed:** a short final report that ties the exhibits together

All traffic is simulated. IP addresses come from private and documentation ranges (10.12.25.0/24, 198.51.100.0/24, 203.0.113.0/24), domains end in `.internal` or `.example`, and the "malware" is a plain text file.

## Publish it on GitHub Pages

1. Create a new **public** repository on GitHub (for example `nice-list-forensics`).
2. Upload every file and folder in this directory to the repository root, including `.nojekyll`, `assets/` and `pcaps/`. (On github.com: **Add file**, **Upload files**, then drag the folder contents in.)
3. Open **Settings**, **Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. After a minute or two the site appears at `https://<your-username>.github.io/<repo-name>/`.

The site is plain HTML, CSS and JavaScript with no build step. It also works offline: open `index.html` straight from a USB stick.

## Collecting results

Students' progress saves in their own browser. From the home page they can **Download results** (a .txt file) or **Copy results** to paste into an LMS or email.

To collect results centrally, create a free form endpoint (for example at formspree.io), then paste its URL into `assets/config.js`:

```js
window.SITE_CONFIG = {
  courseName: "Network Forensics 101",
  submitUrl: "https://formspree.io/f/your-form-id"
};
```

A **Send to instructor** button then appears and posts each student's name, score and per-question results.

## How answers are checked

`assets/labs.js` stores each accepted answer only as a salted SHA-256 hash. The browser normalises what a student types (lower case, trimmed, numbers and lists tidied) and compares hashes. The answers themselves are not in this repository, so viewing the page source doesn't reveal them. A determined student could brute-force short numeric answers; for graded work, compare downloaded results with the instructor answer key.

**Keep the instructor answer key out of this repository.**

## Credits

Fonts: Zilla Slab (Mozilla), Atkinson Hyperlegible (Braille Institute) and JetBrains Mono, all under the SIL Open Font License (see `assets/fonts`). Santa, the elves, the reindeer and Krampus come from public-domain folklore.
