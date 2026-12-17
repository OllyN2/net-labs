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
