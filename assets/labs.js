// Generated file. Answers are stored only as salted SHA-256 hashes.
window.LABS = [
 {
  "id": "lab0",
  "exhibit": "Exhibit 0",
  "title": "The Cocoa Run",
  "kind": "Guided demo",
  "minutes": 25,
  "pcap": "lab0_cocoa_run.pcap",
  "protocols": [
   "ARP",
   "DNS",
   "TCP",
   "HTTP"
  ],
  "story": "Thursday 17 December, the day before the trouble. Prancer orders a hot cocoa from the workshop's internal Cocoa Bar website. Nothing bad happens here, and that's the point: before you can spot strange traffic, you need to know what normal traffic looks like. Work through this one together with your instructor.",
  "filters": [
   "dns",
   "arp",
   "tcp.flags.syn == 1",
   "http",
   "http.request.method == \"POST\""
  ],
  "questions": [
   {
    "id": "q1",
    "q": "What is the IP address of Prancer's computer?",
    "hint": "Look at the source IP of the first DNS query. Filter: dns",
    "learn": "Every investigation starts by identifying who is who on the network.",
    "hashes": [
     "3dcf43c01a6b200f263355e09b0e886b84d781e8b616ec20fd3e03cef87cd36b"
    ]
   },
   {
    "id": "q2",
    "q": "Which domain name did Prancer's computer look up?",
    "hint": "Expand the DNS query in the packet details pane and read the Queries section.",
    "hashes": [
     "e33414f3114dbc45f73df3c315641c80e651666e6b8bdc6d834528f946b71457"
    ]
   },
   {
    "id": "q3",
    "q": "What IP address did the DNS server return for that name?",
    "hint": "Find the DNS response (dns.flags.response == 1) and expand Answers.",
    "hashes": [
     "347c0dbe6fc17bb85be23ec7ae44c2833d630ca43dcf50c615bba68b1cff1c4b"
    ]
   },
   {
    "id": "q4",
    "q": "Before the computer can send to 10.12.25.40, it broadcasts \"Who has 10.12.25.40?\". Which protocol is that?",
    "hint": "It maps IP addresses to MAC addresses on the local network.",
    "hashes": [
     "e66899180ca4af097ef641a34f99f2fb38f918eb5a825b4e7524e59041324b3d",
     "fdee92f08e35ec06a2be8f3ecd16dfec2f04d4af53e9fafe35796d7e77b3f72e"
    ]
   },
   {
    "id": "q5",
    "q": "Which TCP flags are set in the second packet of the three-way handshake?",
    "hint": "The handshake is SYN, then ?, then ACK. Check the Flags line of the server's reply.",
    "type": "set",
    "learn": "SYN, SYN/ACK, ACK opens every TCP connection. Scans and floods abuse this pattern.",
    "hashes": [
     "c91728c63ef315256a5ad22c69f15921e444f3e7a775d1ba3ab7b94db4c03ac6",
     "da5cfecb8f5dfcdad175af54f5a780382d14c538d9f04a4d2a2a039b2edc28f9"
    ]
   },
   {
    "id": "q6",
    "q": "What web server software does the Cocoa Bar run? Include the version.",
    "hint": "Look for the Server header in an HTTP response, or use Follow, then TCP Stream.",
    "hashes": [
     "04318a1e63186aecb3e5abbd2d35be1704855406e93f78e872b659b96e6a1bb2",
     "92dfabcc1c2c5845d6f2fce1e3e66474cfc89e4b1ada9562a54eca7c987a8aee",
     "95974a250be7f8aa9f7b4825426bf8e66d1ce440b7d7323e62f706f774b2b828"
    ]
   },
   {
    "id": "q7",
    "q": "Which HTTP status code came back for /favicon.ico?",
    "hint": "Filter: http.response. Status codes are 3-digit numbers.",
    "type": "number",
    "hashes": [
     "535e4a56fed16090aec7c96baf2686cb2c2b88edc8b7be969c48d42182cae4fd"
    ]
   },
   {
    "id": "q8",
    "q": "Which HTTP method did Prancer use to send the order?",
    "hint": "GET asks for a page. Which method sends form data to the server?",
    "hashes": [
     "684104e551b7e2998e7d7621f7db6b6e92b2c94d33ccbaab328facf7de704d4e"
    ]
   },
   {
    "id": "q9",
    "q": "Which drink did Prancer order?",
    "hint": "Expand HTML Form URL Encoded in the POST packet. A + means a space.",
    "hashes": [
     "1ede41eb75c9cdb6dba007dc4f3c6813a57b74ac32a192155f649b1c239d7e5f",
     "d4f84dbd45c2d2dae5b08ba847789032c14a4d32e81b82421b876c386b61e524",
     "f82f16a130b71e7ae1ec0cb3c47c69ed6d98c672438f0b3a131fba9e6f56f876"
    ]
   },
   {
    "id": "q10",
    "q": "How many marshmallows did Prancer ask for?",
    "hint": "Same packet, the marshmallows field.",
    "type": "number",
    "hashes": [
     "ca0fbe1cfde25f3b2d3fb5446225066ae63e7943b8c894782767f0cf5997b075"
    ]
   },
   {
    "id": "q11",
    "q": "What order number did the server send back?",
    "hint": "Follow the TCP stream and read the last server response (blue text).",
    "learn": "Cleartext HTTP exposes everything: form fields, cookies, and replies.",
    "hashes": [
     "6f9d9b8df232e7d729ccc6dfc7b10c29b0083d302e27cf62ed533048fd985b8a",
     "75f87ca5d9fd3e0d7f06fe6fed622984944949b212577314ab06da2511b70543",
     "fdfd0629bf06317fcb8417e9dabc3ce7e0e2ad823f67b25d5005ba1b3a224459"
    ]
   },
   {
    "id": "q12",
    "q": "Save menu.txt with File, Export Objects, HTTP. How many gingerbread coins does the most expensive drink cost?",
    "hint": "In the Export dialog, select menu.txt, click Save, then open it in a text editor.",
    "type": "number",
    "learn": "Export Objects rebuilds files that crossed the network, which is how analysts recover malware samples.",
    "hashes": [
     "dc9e6e7ac7558d9dcf18706287eb362d0ee808131403db692fb868cf9ff09688"
    ]
   }
  ],
  "sha256": "1c8a988ee8e5885d051a31dd0d152abbd58914b834ca80457eb402c32f795dfa",
  "bytes": 5579
 },
 {
  "id": "lab1",
  "exhibit": "Exhibit 1",
  "title": "Who's in the Workshop?",
  "kind": "Warm-up",
  "minutes": 15,
  "pcap": "lab1_whos_in_the_workshop.pcap",
  "protocols": [
   "DHCP",
   "ARP",
   "DNS"
  ],
  "story": "Friday 18 December, 08:00 UTC. The elves arrive and switch on their computers, and the IT elf captures the morning start-up traffic. Build an inventory of every device on the network and find the one that doesn't belong.",
  "filters": [
   "dhcp",
   "dhcp.option.dhcp == 5",
   "dhcp.option.hostname",
   "arp",
   "dns.flags.response == 0"
  ],
  "tips": [
   "Statistics, Endpoints, Ethernet tab: tick Name resolution to see the maker of each network card.",
   "Add a column: right-click a field in the packet details pane, then Apply as Column."
  ],
  "questions": [
   {
    "id": "q1",
    "q": "Evidence first. Calculate the SHA-256 hash of the PCAP you downloaded and check it against the hash on this page. Type its first 8 characters.",
    "hint": "Windows: Get-FileHash file.pcap. macOS: shasum -a 256 file.pcap. Linux: sha256sum file.pcap.",
    "learn": "Hashing proves your copy of the evidence is identical to the original. It's the first step of chain of custody.",
    "hashes": [
     "3a4333760f64dc276739ac09929c56dad3016ea899ae44e4093df3ca5169b8a0"
    ]
   },
   {
    "id": "q2",
    "q": "How many devices received an IP address from DHCP in this capture?",
    "hint": "Count the DHCP ACK messages. Filter: dhcp.option.dhcp == 5",
    "type": "number",
    "hashes": [
     "ac2070153366ed13f0b2b82bd0314896899fac255e312a684b4d3895bdc5b34e"
    ]
   },
   {
    "id": "q3",
    "q": "What is the IP address of the DHCP server?",
    "hint": "Who sends the DHCP Offer and ACK messages? Check option 54, DHCP Server Identifier.",
    "hashes": [
     "27c64273d18162fa8c242e23ae19a78396bac1ce655be45b55334d43b7747c2d"
    ]
   },
   {
    "id": "q4",
    "q": "Which default gateway (router) does DHCP give the clients?",
    "hint": "Expand a DHCP ACK and look for Option (3) Router.",
    "hashes": [
     "7f85ed7bded2dbd77c3fc8f7ddb8208680d6ef5a2cf89cd4a58ac0551e28c900"
    ]
   },
   {
    "id": "q5",
    "q": "How long is each DHCP lease, in hours?",
    "hint": "Option (51) IP Address Lease Time.",
    "type": "number",
    "hashes": [
     "7b72b80bf6265100d2436387ed325df0baa7143941efdef25a8c4e3ce86ff04a"
    ]
   },
   {
    "id": "q6",
    "q": "Which domain name does DHCP give the clients?",
    "hint": "Option (15) Domain Name.",
    "hashes": [
     "b2cba2e87c3ebb497fe92e1bee7f4384452eee0b72effaef93b109433d6dee46"
    ]
   },
   {
    "id": "q7",
    "q": "Which hostname was given the address 10.12.25.105?",
    "hint": "Filter dhcp.option.requested_ip_address == 10.12.25.105 and read Option (12) Host Name.",
    "hashes": [
     "31e3bee3a62ccf284e6825f337d01982800e81c7ebbbf7cef192bdec515cdf2d"
    ]
   },
   {
    "id": "q8",
    "q": "Which company made the network card in the computer named VIXEN?",
    "hint": "Find VIXEN's MAC address in its DHCP Request. Wireshark shows the maker in front of the MAC.",
    "learn": "The first half of a MAC address (the OUI) identifies the manufacturer.",
    "hashes": [
     "01e6c8b5dbcd53edf6d757f605b201ba462b7551e4bf051f19b85b24bede5b16",
     "2b4bf1fcf53f93bf1b7c383fd6f2584557b596a443a89f680853fd6dbddeddf3",
     "2b966c7fe37eb1fa8e7c846ed095945205e30d4f22f86b376bdd4ebf149b9275"
    ]
   },
   {
    "id": "q9",
    "q": "One device is a Raspberry Pi that IT never bought. What hostname did it use?",
    "hint": "Statistics, Endpoints, Ethernet: look for RaspberryPi. Then find its DHCP Request.",
    "learn": "A rogue device with an innocent name is a classic 'drop box' that attackers leave on a network.",
    "hashes": [
     "a98a267acdb5e2abef6c2a1c0971da303930a94bbc3abf27ee27278bc49b440d"
    ]
   },
   {
    "id": "q10",
    "q": "What IP address did the Raspberry Pi receive?",
    "hint": "Your (client) IP address field in the DHCP ACK sent to the Pi's MAC.",
    "hashes": [
     "02bb805fb562de6525053645d2e76264cbce4858718c748a2bdd2e1d8c309600"
    ]
   },
   {
    "id": "q11",
    "q": "Which operating system does the Pi's DHCP Vendor Class Identifier reveal?",
    "hint": "Option (60) in the Pi's DHCP Discover or Request.",
    "hashes": [
     "a5b1a0648bc53f750170382c6326541ced0465f3be7df065aa9aaea56318ff7b"
    ]
   },
   {
    "id": "q12",
    "q": "What was the very first domain name the Raspberry Pi looked up?",
    "hint": "Filter: ip.src == 10.12.25.150 && dns",
    "learn": "Remember this domain. It comes back later in the case.",
    "hashes": [
     "9317c541b06fabb282525756f88165d452fbca5d0868550e074f9e0315cdb3a7"
    ]
   },
   {
    "id": "q13",
    "q": "Which internal server did the Pi look up next? Give the full name.",
    "hint": "Same filter, second query.",
    "hashes": [
     "356d4ba9866ba416a382311a2740204c9f9cc1cc4a67ee7574e879dca3091330"
    ]
   }
  ],
  "sha256": "dd441076b8f9cc824d365153a9c052e9a52265ed71f77f786cfba76ed665a99f",
  "bytes": 23808
 },
 {
  "id": "lab2",
  "exhibit": "Exhibit 2",
  "title": "Knock Knock",
  "kind": "Reconnaissance",
  "minutes": 15,
  "pcap": "lab2_knock_knock.pcap",
  "protocols": [
   "ARP",
   "ICMP",
   "TCP"
  ],
  "story": "13:37 UTC. The network monitor flags a burst of strange traffic. Someone is mapping the workshop: first finding which computers are awake, then checking which doors are open on one of them.",
  "filters": [
   "arp.opcode == 2",
   "icmp.type == 0",
   "tcp.flags.syn == 1 && tcp.flags.ack == 0",
   "tcp.flags.syn == 1 && tcp.flags.ack == 1",
   "tcp.flags.reset == 1"
  ],
  "tips": [
   "Statistics, Conversations, TCP tab shows one row per port probed.",
   "The status bar at the bottom shows how many packets match your filter (Displayed: N)."
  ],
  "questions": [
   {
    "id": "q1",
    "q": "Which IP address is sweeping the network?",
    "hint": "Who sends almost all the ARP requests? Statistics, Endpoints, IPv4 helps.",
    "hashes": [
     "309f520f485de304213868e319fbef4c74e1e9a33a1641940f2708302704fe36"
    ]
   },
   {
    "id": "q2",
    "q": "Which device is that? Use what you learned in Exhibit 1 (hostname).",
    "hint": "Which hostname did 10.12.25.150 have in Exhibit 1?",
    "learn": "Linking evidence across captures is what turns packets into a story.",
    "hashes": [
     "cc1e8b69a4493e7921a912e78c23bc50393f01d11e49d4844100e0e496801c6b"
    ]
   },
   {
    "id": "q3",
    "q": "How many hosts answered the attacker's ARP requests?",
    "hint": "ARP replies have opcode 2. Filter: arp.opcode == 2, then read Displayed in the status bar.",
    "type": "number",
    "hashes": [
     "f05fd3adc6997a67032b79e3b0ad2ea3dd1f10990f2e2d5e1db42faa12042432"
    ]
   },
   {
    "id": "q4",
    "q": "How many hosts replied to the ping (ICMP Echo) requests?",
    "hint": "Echo replies are ICMP type 0. Count unique source IPs.",
    "type": "number",
    "learn": "Windows PCs block ping by default but must answer ARP. That's why ARP sweeps find more hosts.",
    "hashes": [
     "6e346856c16f060c6403bfac1bb8ee484f71ea7d70c536980dd9ef7f2b282da9"
    ]
   },
   {
    "id": "q5",
    "q": "Which IP address was then port scanned?",
    "hint": "Filter tcp and look at the destination of the SYN packets.",
    "hashes": [
     "80d91355b8476d631909fd4395f83e491d1e36f07476a85208da83f866b2300c"
    ]
   },
   {
    "id": "q6",
    "q": "What type of port scan is this?",
    "hint": "The scanner sends SYN, gets SYN/ACK, then sends RST. It never finishes the handshake.",
    "hashes": [
     "028a4e06326d017d6a7bd4d590b152d3d336b0cac39e29a387dbf9c79da59014",
     "11aa6c9dab596b9c076202158fe3299cf3847494caa7b51ce7ee9c264821f698",
     "18b17f87e232866e4f3ee5691718b960b204855f05b8613e5789cab2325ded98",
     "1ea5a49e0a94c912b89b570f3e1dfeb7c364ffdffe4599416abdaed837f9a9a8",
     "26539e7f8d00bc349407b5403dd867dd9bc5907c836f30459729cf328205393a",
     "293c85e0c201f56fd7550616438b28a4cbe35f5e3a365071770678b984cc068b",
     "74193f3aa4d0efc5fcb1b65ae29f1286722cab5b82390267c872335c183939e2",
     "894c2134ea274eb5c9e2e8f2ada2457b7facb7d8faa90a78af65795e9c84a882",
     "aaf403edfd647431dd830bb2150e8a066641d4d35d52b3cf0acf758b8b642981",
     "ac86bc8e71ea430e4c03d821b3937b5ce6659ff32edbe493d6bdd82f012ba602",
     "c870ac176108b065095979ef344c98e3bf40b9f492f9a96c8d85a2c6b1775197",
     "f7b216110c64b9f275be99c0689666fce9f858ba2ee334da41dff96bb35b1fcf"
    ]
   },
   {
    "id": "q7",
    "q": "How many different TCP ports were probed?",
    "hint": "Filter tcp.flags.syn == 1 && tcp.flags.ack == 0, or count rows in Statistics, Conversations, TCP.",
    "type": "number",
    "hashes": [
     "4484c7fb9d0f21ba544498f2297298c818a46f40b472ce2d6bbc93dcf2e21301"
    ]
   },
   {
    "id": "q8",
    "q": "Which ports are open? List them separated by commas.",
    "hint": "Open ports answer with SYN/ACK. Filter: tcp.flags.syn == 1 && tcp.flags.ack == 1",
    "type": "set",
    "hashes": [
     "c3caaf67a54bfb2f93c66d84f2223530dc5690630019b29327193d9818f4a61d"
    ]
   },
   {
    "id": "q9",
    "q": "After an open port answers SYN/ACK, which TCP flag does the scanner send to cut the connection short?",
    "hint": "Filter tcp.port == 21 and look at the third packet.",
    "hashes": [
     "540183c2f511c4a39c08a8f308b381479c77b1745394d39eef2f4b1ef8cd213e",
     "95b09b0bb8a17ed1f2f2ecdc5d42d6e5cf1d3f781149d422b6be15886c92d45a",
     "cb8b99ec54a38de013b3901e37649e1cc3c10277c9edf8f980fdc569f758102e"
    ]
   },
   {
    "id": "q10",
    "q": "Which source port did the scanner use for its probes?",
    "hint": "Look at the source port of any SYN from the scanner.",
    "type": "number",
    "hashes": [
     "c211d65018fa57b7e008058b53b50c82fb207a91570e4f8bd2232250e4d95d4e"
    ]
   },
   {
    "id": "q11",
    "q": "Which service normally listens on the lowest open port?",
    "hint": "Port 21 is a well-known port. Search 'port 21' if unsure.",
    "learn": "Attackers scan to find services worth attacking. FTP is next.",
    "hashes": [
     "11f88e69d9ececee7de0715e575a8fc92919dd297759e585c497562d9591a280",
     "a03443d9f44c0d33fda2d65c5ee4901dfe66ff1f2ea79665ab0a11f59603a6f0"
    ]
   }
  ],
  "sha256": "28b0a270ad9d9563f6ffb6fbb32172f72a0385251951b1aea53b3e2c208f89b2",
  "bytes": 196002
 },
 {
  "id": "lab3",
  "exhibit": "Exhibit 3",
  "title": "Naughty Passwords",
  "kind": "Credential attack",
  "minutes": 20,
  "pcap": "lab3_naughty_passwords.pcap",
  "protocols": [
   "FTP",
   "FTP-DATA",
   "TCP"
  ],
  "story": "13:52 UTC. Minutes after the scan, the Nice List server's FTP service starts rejecting logins, over and over. Then it stops. Find out what got in and what left.",
  "filters": [
   "ftp",
   "ftp.response.code == 530",
   "ftp.request.command == \"PASS\"",
   "ftp.response.code == 230",
   "ftp-data"
  ],
  "tips": [
   "File, Export Objects, FTP-DATA saves every file that was transferred.",
   "Set View, Time Display Format, UTC Date and Time of Day before answering time questions."
  ],
  "questions": [
   {
    "id": "q1",
    "q": "Which FTP server software and version does the welcome banner show?",
    "hint": "The 220 response is the banner. Filter: ftp.response.code == 220",
    "hashes": [
     "3cae470222bb8bebe942e62f012ea54c7beba1eeb5f345efd27f73275f0f7898",
     "52eab6e73b0a65f78c7bd154bc04fb761a9187b90d009786fd8de02f28c8e9b4",
     "84c7d2a28ffec3adf110cf14b373d0ec4b44c461ad264f2f24a538ebc0e154b7",
     "8d5a9a87c1da15744ca85bea4621531442a36e5dd867c7f4e319684999e4e08d",
     "dfdd9e9d4614681a78527197fe651ceb35067f6c14da6591412d3a1af0917615"
    ]
   },
   {
    "id": "q2",
    "q": "Which username is the attacker trying?",
    "hint": "Filter: ftp.request.command == \"USER\"",
    "hashes": [
     "5c1949c0308b6d592e8c3b9d3dcb38c8f0363edd7b2d41de191750f2f10fd02b"
    ]
   },
   {
    "id": "q3",
    "q": "How many failed login attempts are there?",
    "hint": "Failed logins get the response code 530.",
    "type": "number",
    "learn": "Many failures from one IP in a short time is the signature of a brute-force attack.",
    "hashes": [
     "9a9bdbb92864dc8fcca4171ad1bee968b5703aa9aed512f734e3ec6ba59e8d70"
    ]
   },
   {
    "id": "q4",
    "q": "Which password finally worked?",
    "hint": "Find the 230 Login successful response, then look at the PASS command just before it.",
    "learn": "FTP sends passwords in cleartext. Anyone capturing traffic can read them.",
    "hashes": [
     "9ccb1781b667415248004ac1efb6801e8f47f8578046331078c7cd72e7a1e909"
    ]
   },
   {
    "id": "q5",
    "q": "At what time (UTC, HH:MM) did the successful login happen?",
    "hint": "View, Time Display Format, UTC Date and Time of Day. Then read the time of the 230 response.",
    "hashes": [
     "2f3b7db924a5fa7058c131a6a109c3f8d17a761220a775895b38dd3fad118e5e",
     "3edb1b1279901826fba7b52eaee71eac0c00c42e21ae471d49e417bd582a0608"
    ]
   },
   {
    "id": "q6",
    "q": "In passive mode the server tells the client which port to connect to. Which port does the first 227 reply announce?",
    "hint": "227 Entering Passive Mode (a,b,c,d,p1,p2). Port = p1 × 256 + p2. Wireshark also shows it as Passive port.",
    "type": "number",
    "hashes": [
     "4a433c11226b4e2597355a096bcc68d17f82bae0361a5bfc628b844a7d60b77d"
    ]
   },
   {
    "id": "q7",
    "q": "What is the name of the first file the attacker downloaded?",
    "hint": "Downloads use the RETR command.",
    "hashes": [
     "de9d56dccbe09db0caf46041519364fdc124678f70f231d3c1a67a8021d7b5d4"
    ]
   },
   {
    "id": "q8",
    "q": "Export that file (File, Export Objects, FTP-DATA). How many people are marked naughty?",
    "hint": "Open the CSV in a spreadsheet or text editor and count the rows with status naughty.",
    "type": "number",
    "hashes": [
     "2b4fd399d5363ceac92798e7686b2c0f3a2c85dd58438c6402252a8bc4957559"
    ]
   },
   {
    "id": "q9",
    "q": "Which gift is listed for Theo Winterbottom?",
    "hint": "Search the CSV for Theo.",
    "hashes": [
     "3401db7be376aaf6ff6fff03852a80cf7587e315f4fbee86940c4af12b7b502b",
     "6c7604871f48682d309968ba8330bb214646de7294a47c9dc18fef3d14fd39d0"
    ]
   },
   {
    "id": "q10",
    "q": "The attacker also downloaded notes_to_self.txt. Whose laptop does it say holds Mrs. Claus's cookie recipe?",
    "hint": "Export notes_to_self.txt or follow its FTP-DATA stream.",
    "learn": "Attackers read notes to plan their next move. Keep an eye on Dancer.",
    "hashes": [
     "3b87428a97a06439fb3e2705eda9913611ec8ef92a159d09dd9d8bb0f1355dec",
     "617e4eaba2ea01f3e4434bc72bed38cb355bb1ab15ec1e070cb90dbe7fd30cb8",
     "9c010775a0152a903c2efc8542f6577851d01cee6b907cd4c8e6b1c2ba262089",
     "c8ee58337a756fd65b20ea3b6ec31fba7a3fa3a8b4ce5d42cd0c3b00af203c78",
     "dd0ccb339e376281c16d675a21ecad09e2ed1231ab58b38af888fcf1f7ab1fa5"
    ]
   },
   {
    "id": "q11",
    "q": "Which file did the attacker upload?",
    "hint": "Uploads use the STOR command.",
    "hashes": [
     "e93fac70f6c24bc812abe9c992e4b00144b90d5835af760c00eea3aad9eec270"
    ]
   },
   {
    "id": "q12",
    "q": "Which group signed the uploaded note?",
    "hint": "Export krampus_was_here.txt and read the last line.",
    "hashes": [
     "e3e665f05bf7c49b711e7d7003af404793f370395c4b820820c07588e6a49ead",
     "e68503608520ac336b0ee0f94c769a52c6e0356fb75992e6f65f7ef0108212ea"
    ]
   }
  ],
  "sha256": "b724aa8ba42396638026da23f18c4baba77b19080d509593e54e5b90f349b656",
  "bytes": 47603
 },
 {
  "id": "lab4",
  "exhibit": "Exhibit 4",
  "title": "Special Delivery",
  "kind": "Phishing",
  "minutes": 20,
  "pcap": "lab4_special_delivery.pcap",
  "protocols": [
   "SMTP",
   "IMF",
   "DNS",
   "HTTP"
  ],
  "story": "15:20 UTC. An email about a holiday bonus arrives at the workshop mail server, addressed to Dancer. A little later, Dancer's laptop downloads something. Trace the phish from delivery to download.",
  "filters": [
   "smtp",
   "imf",
   "dns",
   "http.request",
   "http.response"
  ],
  "tips": [
   "Right-click an SMTP packet, then Follow, TCP Stream, to read the whole email.",
   "File, Export Objects, IMF saves the email as an .eml file you can open in a mail program."
  ],
  "questions": [
   {
    "id": "q1",
    "q": "Which IP address delivered the email to the workshop mail server?",
    "hint": "Who is the client in the SMTP conversation (the one sending EHLO)?",
    "hashes": [
     "2f3cdcc84767cc91364dba5b85d7792d7c47f56c91bceff09b346716d42e6d95"
    ]
   },
   {
    "id": "q2",
    "q": "Which sender address appears in the MAIL FROM command?",
    "hint": "Filter: smtp.req.command == \"MAIL\"",
    "hashes": [
     "73acda0973aed7fc780c8a0cc6e33f149151b09c3705918dc602f4115755b489"
    ]
   },
   {
    "id": "q3",
    "q": "The sender's domain is a look-alike of northpole. Which character stands in for the letter o?",
    "hint": "Compare n0rthpole with northpole letter by letter.",
    "learn": "Look-alike (typosquatted) domains are a top phishing trick. Read sender domains slowly.",
    "hashes": [
     "2b4e5682f185fe71a4813b0bb9b39380761cce667071e442df92dadac6211843",
     "2ccdacf884ecb29dae0adc7d49180e015631b786f037587992d043f5bca69784",
     "329a3940e6253fccae041deef309fe14237bae52430149fa0a6ee06de7959f30",
     "44337ffed443b2008a1590475a3c0fa1ebefb107f721b411e7f148692e51e8bb",
     "622dd3ef22b20674a3787eb5acb8d9740322068b848789120b4dd2f9e933a65e",
     "81325e28ee038d147e6a28eaa614c98a40a253a5324370546d15eb8ed14ffa81",
     "8e7f6365fb5e0b1b5ddb5be168b5e376c2f0c57a5c0d87161dbcc9ba78e63542",
     "a7212a218da5af4031af83f382fb2ebeae3c5e5e67a4a31be7f0f12f3bb94114",
     "cee53344e54f6bfa366809df2cc549a2e56f04204a02b6e18b1e55efe4aab02a",
     "f07d15718f864143e5ee66fda466dfb7d6197e11764e3f724b7429a90202d126"
    ]
   },
   {
    "id": "q4",
    "q": "What is the email's subject line?",
    "hint": "Filter imf and read the Subject field. Right-click it, then Copy, Value.",
    "hashes": [
     "f3baa881981afdc5b996a382f7c1a589fe8184cbfffc57fc96c5e0a3027d0f81"
    ]
   },
   {
    "id": "q5",
    "q": "Replies would go to a different address. What is the Reply-To address?",
    "hint": "It's one of the email headers in the IMF section.",
    "hashes": [
     "3c9b2a2560267701e1bc04b3cd878273288c5b04362ad31c8de22901ef0efeb3"
    ]
   },
   {
    "id": "q6",
    "q": "Which domain does the link in the email point to?",
    "hint": "Read the email body (Follow, TCP Stream) and find the http:// link.",
    "hashes": [
     "f7c50dc759271e919efdccaa9d05c4826f9f147535574cdd33f9236065044785"
    ]
   },
   {
    "id": "q7",
    "q": "Which IP address did that domain resolve to?",
    "hint": "Filter: dns.qry.name == \"bonus-n0rthpole.example\"",
    "hashes": [
     "47a7ee1807957f2465375e3d5fd1d7ba169c1ee274ac4c616f20f089433f9a72"
    ]
   },
   {
    "id": "q8",
    "q": "Which internal IP address clicked the link?",
    "hint": "Who sent the HTTP GET request to that domain?",
    "hashes": [
     "ed8847c3b0d3ad98de034b57cea797ff1ec9da28d9af0b1ca768445250e81605"
    ]
   },
   {
    "id": "q9",
    "q": "What is the name of the file that was downloaded?",
    "hint": "Filter http.request and read the URIs, or open File, Export Objects, HTTP.",
    "hashes": [
     "39dcbef3f73157eb02b824e9564dd043e1806422f2e315910df1271a75536020"
    ]
   },
   {
    "id": "q10",
    "q": "What is the file's real extension?",
    "hint": "Windows hides known extensions, so the user may only have seen .pdf.",
    "learn": "A double extension disguises a program as a document.",
    "hashes": [
     "0ad6e0f6a05d0463d858eadeb3d81a828a74b81b14169b661eae1ccf77714c2f",
     "2392fff07da7fc7131af046daac9892068f26182d0ff25e40fcbf6310b009785"
    ]
   },
   {
    "id": "q11",
    "q": "Export the file and calculate its SHA-256 hash. Enter the full hash.",
    "hint": "File, Export Objects, HTTP, save it, then hash it (Get-FileHash, shasum -a 256 or sha256sum). It's a harmless text file.",
    "learn": "Analysts search file hashes in threat-intel services such as VirusTotal to identify known malware.",
    "hashes": [
     "3aaa1a9527a887aefebedcaf4313c0023d6f81217397f4bff6691584ec12a169"
    ]
   },
   {
    "id": "q12",
    "q": "About how many whole minutes passed between the email arriving and the file download?",
    "hint": "Compare the time of the 250 queued response with the time of the GET for the .exe. Use UTC time display.",
    "type": "number",
    "hashes": [
     "0e4df025244d620c832b1c67da29e39bdd480736e18ff15eecfe87302e3208a5",
     "2c3e585eeadbce7063812e3f08c0c3742db5a3bd7eabb7a6b6c7b0fc09d8995f",
     "6798b40770d6ddb6c2902f6dfe4393b95acde81f0c49ef42230021368e1d086f",
     "c75fc471cb5b5367e16848bb3deab5ebed20fe065a24241ae0f24e7eb41a9aa2",
     "ed38c2526006651e8dd8f6264ffc289450e5c3bae2d807f09296ac85150318bf"
    ]
   },
   {
    "id": "q13",
    "q": "Open the exported file in a text editor. Which command-and-control (C2) domain does it mention?",
    "hint": "Look for the line that starts with SleighBell.",
    "hashes": [
     "0ce6282fe8ceb03a2858b0dfd104e4c45c65daa04790328e62caae56de73c2f1"
    ]
   }
  ],
  "sha256": "56f4816c1d87513db11ae414bee2eebb2b5a53da664f37a17dc8087a4f45a879",
  "bytes": 9290
 },
 {
  "id": "lab5",
  "exhibit": "Exhibit 5",
  "title": "Sleigh Bells Ring",
  "kind": "C2 and exfiltration",
  "minutes": 25,
  "pcap": "lab5_sleigh_bells.pcap",
  "protocols": [
   "HTTP",
   "DNS",
   "Base64",
   "Hex"
  ],
  "story": "15:46 UTC. Right after the download, Dancer's laptop starts calling an outside server at a steady rhythm. Find the beacon, decode the attacker's order, and rebuild what was stolen.",
  "filters": [
   "http.request",
   "http.user_agent",
   "http.response",
   "dns.flags.response == 0",
   "dns.qry.name contains \"frostbyte\""
  ],
  "tips": [
   "CyberChef (gchq.github.io/CyberChef) decodes Base64 and Hex in your browser.",
   "Statistics, Conversations, TCP shows when each connection started.",
   "tshark -r lab5_sleigh_bells.pcap -Y 'dns.qry.name contains \"frostbyte\" && dns.flags.response == 0' -T fields -e dns.qry.name"
  ],
  "questions": [
   {
    "id": "q1",
    "q": "Which external IP address is Dancer's laptop calling?",
    "hint": "Filter http.request and read the destination.",
    "hashes": [
     "43c17578ed48cc27fb041a386abee51f42b225532559b3f5852d1b7032c0b00f"
    ]
   },
   {
    "id": "q2",
    "q": "On which TCP port?",
    "hint": "It's not 80.",
    "type": "number",
    "hashes": [
     "6f7da9205818c0d67916c0929bd56cf9c0037fd884f1e0af53848efb6f5545c9"
    ]
   },
   {
    "id": "q3",
    "q": "What User-Agent does the malware send?",
    "hint": "Expand the HTTP request headers.",
    "learn": "Unusual User-Agent strings make great detection rules.",
    "hashes": [
     "71a2d39d4a1861b9b08ca13c887e24e05a25cd351f3d061a986f4f7d98c22cbc"
    ]
   },
   {
    "id": "q4",
    "q": "How many seconds apart are the check-ins? (the beacon interval)",
    "hint": "Filter http.request and change the Time column to Seconds Since Previous Displayed Packet.",
    "type": "number",
    "learn": "Regular, clock-like connections are a hallmark of malware beacons.",
    "hashes": [
     "8532e54f4c752281cdbaa8d941ae3a2eee7c36bc6f10278fb77f264da27b0c04"
    ]
   },
   {
    "id": "q5",
    "q": "How many check-ins are in the capture?",
    "hint": "Count the POST requests.",
    "type": "number",
    "hashes": [
     "4b1a400f3a82d4de6fb3ed1833ff09d82051279d111a96823798d77e3bf48d17"
    ]
   },
   {
    "id": "q6",
    "q": "One server reply contains a real task in Base64. Decode it. Which file did the attacker ask for?",
    "hint": "Most replies say \"task\": \"sleep\". Find the one that doesn't and decode it in CyberChef (From Base64).",
    "hashes": [
     "3b04aacd188635e544bdaf209485f3b61a9432a118761bc7800309e503380168"
    ]
   },
   {
    "id": "q7",
    "q": "Which domain receives the stolen data over DNS?",
    "hint": "Look for very long, odd-looking DNS query names right after the task.",
    "hashes": [
     "2022694b414cb350228ebc1fd8415eb46a29d75a8f8ad887ae663606f43bee5f"
    ]
   },
   {
    "id": "q8",
    "q": "How many DNS queries carry stolen data?",
    "hint": "Filter dns.flags.response == 0 && dns.qry.name contains \"frostbyte\"",
    "type": "number",
    "hashes": [
     "19f26154dc2a860a0a628c8eb73c9e222b756df7e46bb8d271df5ef4f00627f7"
    ]
   },
   {
    "id": "q9",
    "q": "Put the hex pieces in order (00, 01, 02…), join them, and decode from hex. What is the secret ingredient?",
    "hint": "Each query looks like NN.<hex>.frostbyte.example. Copy the middle parts in order into CyberChef and use From Hex.",
    "learn": "DNS tunnelling hides data in lookups because DNS is almost never blocked.",
    "hashes": [
     "5989883a797664920ca5e6c9967265df36ce6d00b101c24433d4d8015acf7a4f",
     "74b8fbf85308d6b93d650b3ffccfefc04009621fe126bcb01ef69dd884f8b700",
     "bcdaf7b59ca06f17a66f981ccf65eade6ddf417e39832f565208fe3a5a51bdc2"
    ]
   },
   {
    "id": "q10",
    "q": "According to the recipe, how many minutes do the cookies bake?",
    "hint": "Read the decoded text.",
    "type": "number",
    "hashes": [
     "27c3100d0025f919bc203985f6b60168a3db22696244cb04e3284aac310a042a"
    ]
   },
   {
    "id": "q11",
    "q": "This exfiltration domain appeared earlier in the case. Which device looked it up first? (hostname)",
    "hint": "Go back to Exhibit 1 and the Raspberry Pi's first DNS lookup.",
    "learn": "One shared domain ties the rogue Pi and the phishing attack to the same crew.",
    "hashes": [
     "b8efd57d9b42b431b39c5b597c2b97f6df253b677a5dc21fe88e99f3914fdd3f"
    ]
   }
  ],
  "sha256": "5a32994f2a6956c15bf932e8e5597350650800c3c316bedca7a15862602d96c4",
  "bytes": 18143
 },
 {
  "id": "case",
  "exhibit": "Case file",
  "title": "Case Closed",
  "kind": "Final report",
  "minutes": 10,
  "pcap": null,
  "protocols": [
   "All exhibits"
  ],
  "story": "Time to brief Santa. Pull the evidence from every exhibit into one timeline. Set Wireshark to show UTC (View, Time Display Format, UTC Date and Time of Day).",
  "filters": [],
  "questions": [
   {
    "id": "q1",
    "q": "What hostname did the attackers' rogue device use?",
    "hint": "Exhibit 1.",
    "hashes": [
     "7dfff90e64d6ea738df368b0d593a2ac38fc9b4eaf11e82772bd8337e826caba"
    ]
   },
   {
    "id": "q2",
    "q": "Which group claimed responsibility?",
    "hint": "Exhibit 3.",
    "hashes": [
     "201f035b6d10aa4f8c827daeb7d3f07caab7bb61d9b9289f689da392fdf522f2",
     "7035f0f3726380568cf071c814b3ee4ae1b3893b98f34fc0fbfe57c6ad977ae4"
    ]
   },
   {
    "id": "q3",
    "q": "Which elf's computer was infected through phishing? (hostname)",
    "hint": "Exhibits 4 and 5.",
    "hashes": [
     "732452caaaddf11a3d5cc6cd4a2c9f77a0621183cd3c836e72ac9db766747620"
    ]
   },
   {
    "id": "q4",
    "q": "Which two application protocols carried stolen data out? List both, separated by a comma.",
    "hint": "One moved the Nice List; the other hid the recipe in lookups.",
    "type": "set",
    "hashes": [
     "0cbd6d296df1e3f58f042864840cd7ff7d5ac90b3745957b6211a95f4049b3b7",
     "253c923b63286d99e4e4bafb8c089d634e7d3ed138f5b7883469c7bf79a4f564",
     "d7803c123b6babd9cc6f70d5c7ab82f19e948ccf0c656123565f0801390385b2"
    ]
   },
   {
    "id": "q5",
    "q": "Timeline: at what time (UTC, HH:MM) did the rogue device get its IP address?",
    "hint": "Exhibit 1, the DHCP ACK for 10.12.25.150.",
    "hashes": [
     "0174d51ba6deef2146ca5ffdfc70b7fabc9b01ed2ea2d1e5366da96937fd3d30",
     "338f5e0b19854497c5e1cc72caa85cbdabcd51ac9b13b10f02d50b6a0bee8cdd",
     "462ba422624073b84547167ea09948b680505a2c3e97771158514cfa3444da19",
     "f9e7e0ee26f61d1adde93fc63e520521059b28019a093a1ee3493363c664d3ec"
    ]
   },
   {
    "id": "q6",
    "q": "Timeline: at what time (UTC, HH:MM) did the network sweep start?",
    "hint": "Exhibit 2, the first packet.",
    "hashes": [
     "5ccc06050cec09f25522ad9922f488b5fe8528561c030d2e4e431cd692ddf9fb",
     "9ee3f0bd4220c37b29dc6fca955544813f6e5f6aa514a40d0cef21bd6a832f43"
    ]
   },
   {
    "id": "q7",
    "q": "Timeline: at what time (UTC, HH:MM) did the DNS exfiltration begin?",
    "hint": "Exhibit 5, the first frostbyte query.",
    "hashes": [
     "6d5e07c83c6f93f2dfb2983b05eae74eb6a8b1aa29092a0efb9adbcb63439b23",
     "fe28808369151f09e003f3feba60ca29d3cb4e2037f3ee774bf8b29795ce27d7"
    ]
   }
  ]
 }
];
