document.addEventListener('DOMContentLoaded', () => {

    const questions_data = [
        // Chapter 5: Software System - 100 Questions
        {"question": "What is the primary function of an operating system?", "urdu_question": "آپریٹنگ سسٹم کا بنیادی کام کیا ہے؟", "options": ["To create documents", "To manage hardware resources and provide a user interface", "To perform calculations", "To design graphics"], "answer": "To manage hardware resources and provide a user interface"},
        {"question": "Which software is used to enhance system performance and security?", "urdu_question": "سسٹم کی کارکردگی اور سیکیورٹی کو بڑھانے کے لیے کون سا سافٹ ویئر استعمال کیا جاتا ہے؟", "options": ["Operating system", "Utility software", "Application software", "Device drivers"], "answer": "Utility software"},
        {"question": "What role do device drivers play in a computer system?", "urdu_question": "کمپیوٹر سسٹم میں ڈیوائس ڈرائیورز کا کیا کردار ہے؟", "options": ["Manage files", "Facilitate communication between hardware devices and the OS", "Create presentations", "Enhance graphics performance"], "answer": "Facilitate communication between hardware devices and the OS"},
        {"question": "Which of the following is an example of application software?", "urdu_question": "درج ذیل میں سے کون سا ایپلیکیشن سافٹ ویئر کی مثال ہے؟", "options": ["Microsoft Word", "BIOS", "Disk Cleanup", "Device Manager"], "answer": "Microsoft Word"},
        {"question": "What is the main purpose of spreadsheet software?", "urdu_question": "اسپریڈشیٹ سافٹ ویئر کا بنیادی مقصد کیا ہے؟", "options": ["To edit text documents", "To organize and analyze data", "To create visual content", "To enhance system security"], "answer": "To organize and analyze data"},
        {"question": "How does utility software differ from application software?", "urdu_question": "یوٹیلیٹی سافٹ ویئر ایپلیکیشن سافٹ ویئر سے کیسے مختلف ہے؟", "options": ["Utility software manages hardware, while application software performs specific tasks for users.", "Utility software creates documents, while application software manages hardware.", "Utility software performs specific tasks for users, while application software manages hardware.", "Utility software is free, while application software is paid."], "answer": "Utility software manages hardware, while application software performs specific tasks for users."},
        {"question": "Which type of software would you use to design a logo?", "urdu_question": "لوگو ڈیزائن کرنے کے لیے آپ کس قسم کا سافٹ ویئر استعمال کریں گے؟", "options": ["Operating system", "Spreadsheet software", "Graphic design software", "Utility software"], "answer": "Graphic design software"},
        {"question": "What is the function of system software?", "urdu_question": "سسٹم سافٹ ویئر کا کیا کام ہے؟", "options": ["To facilitate communication between hardware and software", "To perform specific tasks for the user", "To create visual content", "To organize and analyze data"], "answer": "To facilitate communication between hardware and software"},
        {"question": "Why are operating system updates important?", "urdu_question": "آپریٹنگ سسٹم کی اپ ڈیٹس کیوں اہم ہیں؟", "options": ["They increase screen brightness", "They add more fonts", "They enhance security and fix bugs", "They improve battery life"], "answer": "They enhance security and fix bugs"},
        {"question": "What is a common task you can perform using word processing software?", "urdu_question": "ورڈ پروسیسنگ سافٹ ویئر کا استعمال کرتے ہوئے آپ کون سا عام کام انجام دے سکتے ہیں؟", "options": ["Create and edit text documents", "Manage hardware resources", "Enhance system performance", "Organize and analyze data"], "answer": "Create and edit text documents"},
        {"question": "Software is a collection of programs and instructions that tell a computer:", "urdu_question": "سافٹ ویئر پروگرامز اور ہدایات کا ایک مجموعہ ہے جو کمپیوٹر کو بتاتا ہے:", "options": ["What to display", "What to do and how to do it", "When to shut down", "How to connect to the internet"], "answer": "What to do and how to do it"},
        {"question": "Which of these is an example of system software?", "urdu_question": "ان میں سے کون سا سسٹم سافٹ ویئر کی مثال ہے؟", "options": ["Microsoft Word", "Google Chrome", "Linux Operating System", "Minecraft"], "answer": "Linux Operating System"},
        {"question": "Application software is designed to help users perform:", "urdu_question": "ایپلیکیشن سافٹ ویئر صارفین کو انجام دینے میں مدد کے لیے ڈیزائن کیا گیا ہے:", "options": ["System maintenance", "Hardware management", "Specific tasks", "Device installations"], "answer": "Specific tasks"},
        {"question": "Which type of software acts as a bridge between hardware and user applications?", "urdu_question": "کون سا سافٹ ویئر ہارڈ ویئر اور صارف کی ایپلی کیشنز کے درمیان پل کا کام کرتا ہے؟", "options": ["Application Software", "System Software", "Utility Software", "Firmware"], "answer": "System Software"},
        {"question": "Microsoft Windows, macOS, and Linux are all examples of:", "urdu_question": "مائیکروسافٹ ونڈوز، میک او ایس، اور لینکس سب کس کی مثالیں ہیں؟", "options": ["Application software", "Web browsers", "Operating systems", "Utility programs"], "answer": "Operating systems"},
        {"question": "Printer drivers and graphics card drivers are examples of:", "urdu_question": "پرنٹر ڈرائیورز اور گرافکس کارڈ ڈرائیورز کس کی مثالیں ہیں؟", "options": ["Operating Systems", "Application Software", "Device Drivers", "Utility Programs"], "answer": "Device Drivers"},
        {"question": "Which of the following is a utility program?", "urdu_question": "درج ذیل میں سے کون سا یوٹیلیٹی پروگرام ہے؟", "options": ["Google Docs", "Antivirus software", "VLC Media Player", "Safari"], "answer": "Antivirus software"},
        {"question": "What is the primary difference in purpose between system and application software?", "urdu_question": "سسٹم اور ایپلیکیشن سافٹ ویئر کے مقصد میں بنیادی فرق کیا ہے؟", "options": ["System software is for fun, application software is for work", "System software manages hardware, application software performs user tasks", "System software is free, application software is not", "System software is pre-installed, application software cannot be installed"], "answer": "System software manages hardware, application software performs user tasks"},
        {"question": "An Operating System (OS) is a type of:", "urdu_question": "آپریٹنگ سسٹم (OS) کس کی ایک قسم ہے؟", "options": ["Application software", "System software", "Hardware", "Firmware"], "answer": "System software"},
        {"question": "Which OS is known for its Start Menu, taskbar, and windows for applications?", "urdu_question": "کون سا OS اپنے اسٹارٹ مینو، ٹاسک بار، اور ایپلی کیشنز کے لیے ونڈوز کے لیے جانا جاتا ہے؟", "options": ["macOS", "Linux", "Android", "Windows"], "answer": "Windows"},
        {"question": "Which OS is developed by Apple for its Mac computers?", "urdu_question": "کون سا OS ایپل نے اپنے میک کمپیوٹرز کے لیے تیار کیا ہے؟", "options": ["Windows", "Linux", "macOS", "iOS"], "answer": "macOS"},
        {"question": "An open-source OS used for servers and desktop computers is:", "urdu_question": "سرورز اور ڈیسک ٹاپ کمپیوٹرز کے لیے استعمال ہونے والا ایک اوپن سورس OS ہے:", "options": ["Windows", "macOS", "Linux", "Android"], "answer": "Linux"},
        {"question": "Which OS is primarily used for smartphones and tablets, developed by Google?", "urdu_question": "کون سا OS بنیادی طور پر اسمارٹ فونز اور ٹیبلیٹس کے لیے استعمال ہوتا ہے، جسے گوگل نے تیار کیا ہے؟", "options": ["iOS", "Windows", "Android", "macOS"], "answer": "Android"},
        {"question": "One of the primary functions of an OS is managing:", "urdu_question": "OS کے بنیادی کاموں میں سے ایک انتظام کرنا ہے:", "options": ["User documents", "Hardware resources", "Internet speed", "Application design"], "answer": "Hardware resources"},
        {"question": "What allows users to interact with a computer using visual elements like icons and menus?", "urdu_question": "کون سی چیز صارفین کو آئیکنز اور مینوز جیسے بصری عناصر کا استعمال کرتے ہوئے کمپیوٹر کے ساتھ تعامل کرنے کی اجازت دیتی ہے؟", "options": ["CLI (Command-Line Interface)", "API (Application Programming Interface)", "GUI (Graphical User Interface)", "OS Kernel"], "answer": "GUI (Graphical User Interface)"},
        {"question": "Which type of interface requires users to type text commands?", "urdu_question": "کس قسم کا انٹرفیس صارفین سے ٹیکسٹ کمانڈز ٹائپ کرنے کا تقاضا کرتا ہے؟", "options": ["GUI", "Touchscreen", "Voice-controlled", "CLI"], "answer": "CLI"},
        {"question": "When you open Microsoft Word, what is the OS responsible for?", "urdu_question": "جب آپ مائیکروسافٹ ورڈ کھولتے ہیں، تو OS کس چیز کا ذمہ دار ہوتا ہے؟", "options": ["Checking your spelling", "Loading the application into memory and managing its resources", "Designing your document", "Saving the file automatically"], "answer": "Loading the application into memory and managing its resources"},
        {"question": "Disk Cleanup is a utility program that:", "urdu_question": "ڈسک کلین اپ ایک یوٹیلیٹی پروگرام ہے جو:", "options": ["Deletes all your files", "Scans for and removes unnecessary files", "Installs new software", "Checks for viruses"], "answer": "Scans for and removes unnecessary files"},
        {"question": "Antivirus software protects your computer from:", "urdu_question": "اینٹی وائرس سافٹ ویئر آپ کے کمپیوٹر کو کس سے بچاتا ہے؟", "options": ["Hardware failure", "Slow internet", "Viruses and malware", "Power outages"], "answer": "Viruses and malware"},
        {"question": "Backup software is used to:", "urdu_question": "بیک اپ سافٹ ویئر کس لیے استعمال کیا جاتا ہے؟", "options": ["Speed up the computer", "Create copies of files to prevent data loss", "Clean the hard drive", "Update device drivers"], "answer": "Create copies of files to prevent data loss"},
        {"question": "Tools that compress files into formats like .ZIP or .RAR are called:", "urdu_question": "وہ ٹولز جو فائلوں کو .ZIP یا .RAR جیسے فارمیٹس میں کمپریس کرتے ہیں، کیا کہلاتے ہیں؟", "options": ["File compression tools", "Disk cleanup tools", "Antivirus tools", "Backup tools"], "answer": "File compression tools"},
        {"question": "What is the main role of a printer driver?", "urdu_question": "پرنٹر ڈرائیور کا بنیادی کردار کیا ہے؟", "options": ["To store printed documents", "To help the computer send the correct signals to the printer", "To buy ink for the printer", "To design what you print"], "answer": "To help the computer send the correct signals to the printer"},
        {"question": "A graphics card driver helps the computer to:", "urdu_question": "گرافکس کارڈ ڈرائیور کمپیوٹر کو کس میں مدد کرتا ہے؟", "options": ["Play sounds", "Connect to the internet", "Display images and videos correctly", "Manage files"], "answer": "Display images and videos correctly"},
        {"question": "The analogy for a device driver in the text is a:", "urdu_question": "متن میں ڈیوائس ڈرائیور کے لیے کیا تشبیہ استعمال کی گئی ہے؟", "options": ["TV remote control", "Car engine", "Chef's recipe", "School teacher"], "answer": "TV remote control"},
        {"question": "What does PnP (Plug and Play) mean?", "urdu_question": "PnP (پلگ اینڈ پلے) کا کیا مطلب ہے؟", "options": ["You must plug in the power cord", "A device that needs complex installation", "A device that automatically configures itself when connected", "A type of software"], "answer": "A device that automatically configures itself when connected"},
        {"question": "Google Docs and Microsoft Word are examples of:", "urdu_question": "گوگل ڈاکس اور مائیکروسافٹ ورڈ کس کی مثالیں ہیں؟", "options": ["Spreadsheet software", "Word processing software", "Graphic design software", "Operating systems"], "answer": "Word processing software"},
        {"question": "Which software consists of a grid of cells for organizing and analyzing data?", "urdu_question": "کون سا سافٹ ویئر ڈیٹا کو منظم اور تجزیہ کرنے کے لیے سیلز کے گرڈ پر مشتمل ہوتا ہے؟", "options": ["Word processor", "Presentation software", "Spreadsheet software", "Database software"], "answer": "Spreadsheet software"},
        {"question": "Adobe Photoshop and GIMP are primarily used for:", "urdu_question": "ایڈوب فوٹوشاپ اور GIMP بنیادی طور پر کس لیے استعمال ہوتے ہیں؟", "options": ["Writing documents", "Creating spreadsheets", "Graphic design and photo editing", "Browsing the internet"], "answer": "Graphic design and photo editing"},
        {"question": "Which word processor is web-based and allows for real-time collaboration?", "urdu_question": "کون سا ورڈ پروسیسر ویب پر مبنی ہے اور حقیقی وقت میں تعاون کی اجازت دیتا ہے؟", "options": ["Microsoft Word", "Apple Pages", "LibreOffice Writer", "Google Docs"], "answer": "Google Docs"},
        {"question": "Which tool would you use for tasks like budgeting and financial analysis?", "urdu_question": "بجٹ اور مالیاتی تجزیہ جیسے کاموں کے لیے آپ کون سا ٹول استعمال کریں گے؟", "options": ["Adobe Illustrator", "Microsoft Excel", "Google Chrome", "Notepad++"], "answer": "Microsoft Excel"},
        {"question": "Canva is a web-based tool for:", "urdu_question": "کینوا کس کے لیے ایک ویب پر مبنی ٹول ہے؟", "options": ["Word processing", "Spreadsheet analysis", "Graphic design", "System backup"], "answer": "Graphic design"},
        {"question": "What is the function of the BIOS in a computer?", "urdu_question": "کمپیوٹر میں BIOS کا کیا کام ہے؟", "options": ["To run applications", "To manage hardware at a very basic level during startup", "To connect to the internet", "To provide a graphical user interface"], "answer": "To manage hardware at a very basic level during startup"},
        {"question": "Which of these is NOT an operating system?", "urdu_question": "ان میں سے کون سا ایک آپریٹنگ سسٹم نہیں ہے؟", "options": ["iOS", "Android", "Microsoft Office", "Linux"], "answer": "Microsoft Office"},
        {"question": "The software that is usually pre-installed on a computer is:", "urdu_question": "وہ سافٹ ویئر جو عام طور پر کمپیوٹر پر پہلے سے نصب ہوتا ہے:", "options": ["Application software", "System software", "Games", "Web browsers"], "answer": "System software"},
        {"question": "Managing CPU time and memory for different applications is a key task of the:", "urdu_question": "مختلف ایپلی کیشنز کے لیے سی پی یو ٹائم اور میموری کا انتظام کرنا کس کا ایک اہم کام ہے؟", "options": ["User", "Application software", "Operating system", "Device driver"], "answer": "Operating system"},
        {"question": "DOS (Disk Operating System) is an example of which type of interface?", "urdu_question": "DOS (ڈسک آپریٹنگ سسٹم) کس قسم کے انٹرفیس کی مثال ہے؟", "options": ["GUI", "CLI", "Touch-based", "Voice-based"], "answer": "CLI"},
        {"question": "Keeping your system software updated is important for:", "urdu_question": "اپنے سسٹم سافٹ ویئر کو اپ ڈیٹ رکھنا کس لیے اہم ہے؟", "options": ["Security and smooth operation", "Saving battery life", "Making the computer heavier", "Getting more advertisements"], "answer": "Security and smooth operation"},
        {"question": "Which of these is NOT a function of a word processor?", "urdu_question": "ان میں سے کون سا ورڈ پروسیسر کا کام نہیں ہے؟", "options": ["Creating text-based documents", "Formatting text", "Spell checking", "Analyzing large numerical datasets with pivot tables"], "answer": "Analyzing large numerical datasets with pivot tables"},
        {"question": "A vector graphics editor like Adobe Illustrator is used to create:", "urdu_question": "ایڈوب السٹریٹر جیسا ویکٹر گرافکس ایڈیٹر کیا بنانے کے لیے استعمال ہوتا ہے؟", "options": ["Photos", "Videos", "Scalable graphics like logos", "Spreadsheets"], "answer": "Scalable graphics like logos"},
        {"question": "The first computer virus, 'Creeper', was created in which year?", "urdu_question": "پہلا کمپیوٹر وائرس، 'کریپر'، کس سال بنایا گیا تھا؟", "options": ["1981", "1991", "1971", "2001"], "answer": "1971"},
        {"question": "Which type of software ensures different programs do not interfere with each other?", "urdu_question": "کون سا سافٹ ویئر اس بات کو یقینی بناتا ہے کہ مختلف پروگرام ایک دوسرے کے ساتھ مداخلت نہ کریں؟", "options": ["Application Software", "Utility Software", "Operating System", "Device Driver"], "answer": "Operating System"},
        {"question": "LibreOffice Writer and Calc are examples of what kind of software?", "urdu_question": "LibreOffice Writer اور Calc کس قسم کے سافٹ ویئر کی مثالیں ہیں؟", "options": ["Proprietary software", "Paid software", "Open-source software", "System software"], "answer": "Open-source software"},
        {"question": "The main function of a device driver is to act as a(n) ____ between the OS and hardware.", "urdu_question": "ڈیوائس ڈرائیور کا بنیادی کام OS اور ہارڈویئر کے درمیان ایک ____ کے طور پر کام کرنا ہے۔", "options": ["Barrier", "Translator", "Power source", "Security guard"], "answer": "Translator"},
        {"question": "To perform complex formulas and create pivot tables, you would use:", "urdu_question": "پیچیدہ فارمولے انجام دینے اور پیوٹ ٹیبل بنانے کے لیے، آپ استعمال کریں گے:", "options": ["MS Word", "MS Excel", "MS PowerPoint", "MS Paint"], "answer": "MS Excel"},
        {"question": "GIMP is a free and open-source alternative to:", "urdu_question": "GIMP کس کا ایک مفت اور اوپن سورس متبادل ہے؟", "options": ["Microsoft Excel", "Adobe Photoshop", "Google Chrome", "Windows OS"], "answer": "Adobe Photoshop"},
        {"question": "What is the primary objective of software as a system?", "urdu_question": "ایک سسٹم کے طور پر سافٹ ویئر کا بنیادی مقصد کیا ہے؟", "options": ["To run one specific application", "To manage hardware resources and provide a platform for applications", "To be visually appealing", "To connect to the internet"], "answer": "To manage hardware resources and provide a platform for applications"},
        {"question": "If your computer is running slower than usual, which utility program might help?", "urdu_question": "اگر آپ کا کمپیوٹر معمول سے سست چل رہا ہے، تو کون سا یوٹیلیٹی پروگرام مدد کر سکتا ہے؟", "options": ["Backup software", "File compression tool", "Disk Cleanup", "Word processor"], "answer": "Disk Cleanup"},
        {"question": "The first operating system, GM-NAA I/O, was created in the:", "urdu_question": "پہلا آپریٹنگ سسٹم، GM-NAA I/O، کب بنایا گیا تھا؟", "options": ["1940s", "1950s", "1960s", "1970s"], "answer": "1950s"},
        {"question": "Which OS is developed by Apple for iPhones and iPads?", "urdu_question": "کون سا OS ایپل نے آئی فونز اور آئی پیڈز کے لیے تیار کیا ہے؟", "options": ["Android", "macOS", "Windows", "iOS"], "answer": "iOS"},
        {"question": "A user-friendly interface is a key characteristic of a:", "urdu_question": "صارف دوست انٹرفیس کس کی ایک اہم خصوصیت ہے؟", "options": ["CLI", "GUI", "Kernel", "Driver"], "answer": "GUI"},
        {"question": "If you need to send a large folder of photos via email, what utility is most helpful?", "urdu_question": "اگر آپ کو ای میل کے ذریعے تصاویر کا ایک بڑا فولڈر بھیجنے کی ضرورت ہے، تو کون سی یوٹیلیٹی سب سے زیادہ مددگار ہے؟", "options": ["Antivirus", "Disk Cleanup", "File Compression", "Backup Software"], "answer": "File Compression"},
        {"question": "Which of these is NOT an example of application software?", "urdu_question": "ان میں سے کون سا ایپلیکیشن سافٹ ویئر کی مثال نہیں ہے؟", "options": ["Google Chrome", "Fortnite", "Printer Driver", "VLC Media Player"], "answer": "Printer Driver"},
        {"question": "AI-based tools like Grammarly and Microsoft Editor enhance which type of software?", "urdu_question": "گرامرلی اور مائیکروسافٹ ایڈیٹر جیسے AI پر مبنی ٹولز کس قسم کے سافٹ ویئر کو بہتر بناتے ہیں؟", "options": ["Spreadsheet software", "Graphic design software", "Word processing software", "Utility software"], "answer": "Word processing software"},
        {"question": "What is the primary role of software in a computing system?", "urdu_question": "کمپیوٹنگ سسٹم میں سافٹ ویئر کا بنیادی کردار کیا ہے؟", "options": ["To provide physical components", "To act as the intermediary between the user and the hardware", "To generate electricity", "To connect to external devices"], "answer": "To act as the intermediary between the user and the hardware"},
        {"question": "Without software, computers would be:", "urdu_question": "سافٹ ویئر کے بغیر، کمپیوٹرز ہوں گے:", "options": ["Faster", "More efficient", "Useless machines", "Cheaper"], "answer": "Useless machines"},
        {"question": "Which software category helps you perform tasks like writing letters and reports?", "urdu_question": "کون سی سافٹ ویئر کیٹیگری آپ کو خطوط اور رپورٹس لکھنے جیسے کام انجام دینے میں مدد کرتی ہے؟", "options": ["System Software", "Application Software", "Utility Software", "Security Software"], "answer": "Application Software"},
        {"question": "The 'dock' at the bottom of the screen is a feature of which OS?", "urdu_question": "اسکرین کے نیچے 'ڈاک' کس OS کی ایک خصوصیت ہے؟", "options": ["Windows", "Linux", "Android", "macOS"], "answer": "macOS"},
        {"question": "In the TV remote control analogy, what does the 'TV' represent?", "urdu_question": "ٹی وی ریموٹ کنٹرول کی تشبیہ میں، 'ٹی وی' کیا نمائندگی کرتا ہے؟", "options": ["The computer (user)", "The driver (remote)", "The hardware device (TV)", "The operating system"], "answer": "The hardware device (TV)"},
        {"question": "Which type of software provides tools for drawing, painting, and photo editing?", "urdu_question": "کون سا سافٹ ویئر ڈرائنگ، پینٹنگ، اور فوٹو ایڈیٹنگ کے لیے ٹولز فراہم کرتا ہے؟", "options": ["Word Processor", "Spreadsheet", "Graphic Design", "Web Browser"], "answer": "Graphic Design"},
        {"question": "AI features like 'Ideas in Excel' help users to:", "urdu_question": "'آئیڈیاز ان ایکسل' جیسی AI خصوصیات صارفین کو کس میں مدد کرتی ہیں؟", "options": ["Write documents faster", "Analyze data by providing insights and suggesting formulas", "Design better graphics", "Secure the computer"], "answer": "Analyze data by providing insights and suggesting formulas"},
        {"question": "Which of the following is an example of a web browser?", "urdu_question": "درج ذیل میں سے کون سا ویب براؤزر کی مثال ہے؟", "options": ["Microsoft Word", "Mozilla Firefox", "macOS", "Antivirus"], "answer": "Mozilla Firefox"},
        {"question": "The task manager in Windows or activity monitor in Mac helps you see:", "urdu_question": "ونڈوز میں ٹاسک مینیجر یا میک میں ایکٹیویٹی مانیٹر آپ کو کیا دیکھنے میں مدد کرتا ہے؟", "options": ["How much battery is left", "Which applications are running and their resource usage", "Your stored files", "Your internet browsing history"], "answer": "Which applications are running and their resource usage"},
        {"question": "Adobe Sensei is an AI technology used in which type of software?", "urdu_question": "ایڈوب سینسی ایک AI ٹیکنالوجی ہے جو کس قسم کے سافٹ ویئر میں استعمال ہوتی ہے؟", "options": ["Operating Systems", "Graphic design software", "Antivirus programs", "Word processors"], "answer": "Graphic design software"},
        {"question": "Which statement correctly differentiates system and application software installation?", "urdu_question": "کون سا بیان سسٹم اور ایپلیکیشن سافٹ ویئر کی تنصیب میں صحیح فرق کرتا ہے؟", "options": ["Both are always pre-installed", "System software is user-installed, application software is pre-installed", "Application software is user-installed, system software is usually pre-installed", "Neither can be installed by the user"], "answer": "Application software is user-installed, system software is usually pre-installed"},
        {"question": "The software that manages ALL hardware and software on a computer is the:", "urdu_question": "وہ سافٹ ویئر جو کمپیوٹر پر تمام ہارڈویئر اور سافٹ ویئر کا انتظام کرتا ہے، وہ ہے:", "options": ["Device Driver", "Utility Program", "Operating System", "Application"], "answer": "Operating System"},
        {"question": "To protect against a virus from an unknown email attachment, you should use:", "urdu_question": "ایک نامعلوم ای میل اٹیچمنٹ سے وائرس سے بچنے کے لیے، آپ کو استعمال کرنا چاہیے:", "options": ["Disk Cleanup", "Backup software", "Antivirus software", "A file compression tool"], "answer": "Antivirus software"},
        {"question": "Apple Pages is a word processor available on which operating systems?", "urdu_question": "ایپل پیجز ایک ورڈ پروسیسر ہے جو کن آپریٹنگ سسٹمز پر دستیاب ہے؟", "options": ["Windows and Linux", "macOS and iOS", "Android and Windows", "Linux and Android"], "answer": "macOS and iOS"},
        {"question": "CorelDRAW is a popular editor for:", "urdu_question": "کوریل ڈرا کس کے لیے ایک مقبول ایڈیٹر ہے؟", "options": ["Vector graphics", "Raster (photo) graphics", "3D modeling", "Video editing"], "answer": "Vector graphics"},
        {"question": "Which software category would a game like Fortnite fall into?", "urdu_question": "فورٹناائٹ جیسی گیم کس سافٹ ویئر کیٹیگری میں آئے گی؟", "options": ["System Software", "Utility Software", "Application Software", "Operating System"], "answer": "Application Software"},
        {"question": "Which component is NOT managed by the Operating System's resource management function?", "urdu_question": "آپریٹنگ سسٹم کے ریسورس مینجمنٹ فنکشن کے ذریعے کون سا جزو منظم نہیں کیا جاتا؟", "options": ["CPU", "Memory", "The user's thoughts", "Disk drives"], "answer": "The user's thoughts"},
        {"question": "To create a presentation with slides, you would use:", "urdu_question": "سلائیڈز کے ساتھ ایک پریزنٹیشن بنانے کے لیے، آپ استعمال کریں گے:", "options": ["Spreadsheet software (e.g., Excel)", "Presentation software (e.g., PowerPoint)", "Word processing software (e.g., Word)", "Graphic design software (e.g., Photoshop)"], "answer": "Presentation software (e.g., PowerPoint)"},
        {"question": "What is the main function of 'system software'?", "urdu_question": "'سسٹم سافٹ ویئر' کا بنیادی کام کیا ہے؟", "options": ["To play media files", "To create text documents", "To manage system resources and provide a platform for applications", "To browse the web"], "answer": "To manage system resources and provide a platform for applications"},
        {"question": "A key feature of Google Sheets and Docs is:", "urdu_question": "گوگل شیٹس اور ڈاکس کی ایک اہم خصوصیت ہے:", "options": ["They only work offline", "They are part of Microsoft Office", "Real-time collaboration", "They are operating systems"], "answer": "Real-time collaboration"},
        {"question": "If you install a new webcam, you may also need to install a:", "urdu_question": "اگر آپ ایک نیا ویب کیم انسٹال کرتے ہیں، تو آپ کو ایک __ بھی انسٹال کرنے کی ضرورت پڑ سکتی ہے۔", "options": ["New operating system", "Device driver", "Web browser", "Word processor"], "answer": "Device driver"},
        {"question": "Which software helps optimize system performance by removing temporary files?", "urdu_question": "کون سا سافٹ ویئر عارضی فائلوں کو ہٹا کر سسٹم کی کارکردگی کو بہتر بنانے میں مدد کرتا ہے؟", "options": ["Antivirus", "Disk Cleanup", "Backup utility", "Device driver"], "answer": "Disk Cleanup"},
        {"question": "The 'look and feel' of an operating system (e.g., icons, windows) is part of its:", "urdu_question": "ایک آپریٹنگ سسٹم کا 'لک اینڈ فیل' (مثلاً آئیکنز، ونڈوز) اس کے __ کا حصہ ہے۔", "options": ["Kernel", "Device Driver", "User Interface (UI)", "File System"], "answer": "User Interface (UI)"},
        {"question": "Which software allows you to create charts and graphs from numerical data?", "urdu_question": "کون سا سافٹ ویئر آپ کو عددی ڈیٹا سے چارٹ اور گراف بنانے کی اجازت دیتا ہے؟", "options": ["Notepad", "Spreadsheet software", "VLC Player", "GIMP"], "answer": "Spreadsheet software"},
        {"question": "What is the primary risk of not having antivirus software?", "urdu_question": "اینٹی وائرس سافٹ ویئر نہ رکھنے کا بنیادی خطرہ کیا ہے؟", "options": ["Slower computer performance", "Infection by viruses and malware", "Inability to connect to the internet", "Full hard drive"], "answer": "Infection by viruses and malware"},
        {"question": "Which of these is NOT an example of a utility program?", "urdu_question": "ان میں سے کون سا یوٹیلیٹی پروگرام کی مثال نہیں ہے؟", "options": ["Disk Cleanup", "Antivirus", "Google Chrome", "Backup software"], "answer": "Google Chrome"},
        {"question": "The main purpose of application software is to:", "urdu_question": "ایپلیکیشن سافٹ ویئر کا بنیادی مقصد ہے:", "options": ["Manage the computer's hardware", "Fulfill specific user needs and tasks", "Provide a platform for other software", "Ensure system security"], "answer": "Fulfill specific user needs and tasks"},
        {"question": "Apple Numbers is a spreadsheet program available on which platform?", "urdu_question": "ایپل نمبرز ایک اسپریڈشیٹ پروگرام ہے جو کس پلیٹ فارم پر دستیاب ہے؟", "options": ["Windows", "Linux", "Android", "macOS and iOS"], "answer": "macOS and iOS"},
        {"question": "Which of these is an essential tool for any modern computer user to ensure data safety?", "urdu_question": "ڈیٹا کی حفاظت کو یقینی بنانے کے لیے کسی بھی جدید کمپیوٹر صارف کے لیے ان میں سے کون سا ایک ضروری ٹول ہے؟", "options": ["A powerful graphics card", "A large monitor", "Backup software", "A fast processor"], "answer": "Backup software"}
    ];
    
    // State variables
    let questions = [];
    let current_question_index = 0;
    let score = 0;
    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let userName = '';
    let userDetail = '';
    let userPhone = '';
    let timerId = null;

    // DOM Elements
    const allScreens = document.querySelectorAll('.screen');
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultsScreen = document.getElementById('results-screen');
    
    const nameEntry = document.getElementById('name-entry');
    const detailEntry = document.getElementById('detail-entry');
    const phoneEntry = document.getElementById('phone-entry');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    
    const welcomeText = document.querySelector('.welcome-text');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionsContainer = document.getElementById('options-container');
    const feedbackLabel = document.getElementById('feedback-label');

    const resultsSummary = document.getElementById('results-summary');
    const playAgainBtn = document.getElementById('play-again-btn');
    const mainMenuBtn = document.getElementById('main-menu-btn');
    
    const recordModal = document.getElementById('record-modal');
    const viewRecordBtn = document.getElementById('view-record-btn');
    const closeBtn = document.querySelector('.close-button');
    const recordDetails = document.getElementById('record-details');
    const printRecordBtn = document.getElementById('print-record-btn');

    function shuffleArray(array) {
        return [...array].sort(() => Math.random() - 0.5);
    }

    function showScreen(screen) {
        allScreens.forEach(s => s.classList.remove('active'));
        screen.classList.add('active');
    }
    
    function startQuiz() {
        userName = nameEntry.value.trim();
        userDetail = detailEntry.value.trim();
        userPhone = phoneEntry.value.trim();

        if (!userName || !userDetail || !userPhone) {
            alert("Please enter all details: Name, Class/Roll No, and Phone Number.\n(براہ کرم تمام تفصیلات درج کریں: نام، کلاس/رول نمبر، اور فون نمبر۔)");
            return;
        }
        
        current_question_index = 0;
        score = 0;
        correctAnswers = 0;
        incorrectAnswers = 0;
        questions = shuffleArray(questions_data);
        
        welcomeText.textContent = `Welcome, ${userName}!`;
        scoreLabel.textContent = `Score: ${score}`;
        
        // Update title on quiz start
        document.querySelector('.subtitle').textContent = 'Chapter 5: Software System';
        document.querySelector('.quiz-title').textContent = 'Chapter 5 Quiz';
        
        showScreen(quizScreen);
        displayQuestion();
    }

    function displayQuestion() {
        clearTimeout(timerId);
        feedbackLabel.innerHTML = "";
        optionsContainer.innerHTML = "";

        if (current_question_index < questions.length) {
            const q_data = questions[current_question_index];
            progressLabel.textContent = `Question: ${current_question_index + 1} / ${questions.length}`;
            questionEng.textContent = q_data.question;
            questionUrdu.textContent = q_data.urdu_question;

            const shuffledOptions = shuffleArray(q_data.options);

            shuffledOptions.forEach(option => {
                const button = document.createElement('button');
                button.className = 'option-button';
                button.textContent = option;
                button.addEventListener('click', () => selectAnswer(button, q_data.answer));
                optionsContainer.appendChild(button);
            });
        } else {
            showResults();
        }
    }

    function selectAnswer(selectedButton, correctAnswer) {
        document.querySelectorAll('.option-button').forEach(btn => btn.disabled = true);

        if (selectedButton.textContent === correctAnswer) {
            score++;
            correctAnswers++;
            selectedButton.classList.add('correct');
            feedbackLabel.innerHTML = `<span style="color: var(--correct-color);">Correct! (درست)</span>`;
        } else {
            incorrectAnswers++;
            selectedButton.classList.add('wrong');
            feedbackLabel.innerHTML = `<span style="color: var(--wrong-color);">Wrong! (غلط)</span><br><span style="color: var(--primary-text);">Correct was: ${correctAnswer}</span>`;
            document.querySelectorAll('.option-button').forEach(btn => {
                if (btn.textContent === correctAnswer) {
                    btn.classList.add('correct');
                }
            });
        }
        scoreLabel.textContent = `Score: ${score}`;
        timerId = setTimeout(nextQuestion, 2500);
    }
    
    function nextQuestion() {
        current_question_index++;
        displayQuestion();
    }

    function showResults() {
        const percentage = (score / questions.length) * 100;
        resultsSummary.innerHTML = `
            You answered ${score} out of ${questions.length} questions correctly.<br>
            <span class="urdu">آپ نے ${questions.length} میں سے ${score} سوالات کے صحیح جواب دیے۔</span><br>
            <strong>Final Score: ${percentage.toFixed(2)}%</strong>
        `;
        showScreen(resultsScreen);
    }

    function showLoginScreen() {
        nameEntry.value = "";
        detailEntry.value = "";
        phoneEntry.value = "";
        // Update title on returning to main menu
        document.querySelector('.subtitle').textContent = 'Chapter 5: Software System';
        showScreen(loginScreen);
    }

    function showRecordModal() {
        const totalAttempted = current_question_index;
        const percentage = (totalAttempted > 0) ? (score / totalAttempted) * 100 : 0;
        
        recordDetails.innerHTML = `
            <p><strong>Name (نام):</strong> ${userName}</p>
            <p><strong>Class/Roll No (کلاس/رول نمبر):</strong> ${userDetail}</p>
            <p><strong>Phone No (فون نمبر):</strong> ${userPhone}</p>
            <p><strong>Attempted (حل شدہ سوالات):</strong> ${totalAttempted}</p>
            <p class="correct"><strong>Correct (درست جوابات):</strong> ${correctAnswers}</p>
            <p class="wrong"><strong>Incorrect (غلط جوابات):</strong> ${incorrectAnswers}</p>
            <p><strong>Score (اسکور):</strong> ${score}</p>
            <p class="percentage"><strong>Percentage (فیصد):</strong> ${percentage.toFixed(2)}%</p>
        `;
        recordModal.style.display = "flex";
    }

    function printRecord() {
        const recordText = `Name: ${userName}\nClass/Roll No: ${userDetail}\nPhone No: ${userPhone}\n${recordDetails.innerText}`;
        const blob = new Blob([`Shaheen School & Coaching Center\n--- Player Quiz Record ---\nChapter 5: Software System\n\n${recordText}`], { type: 'text/plain' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${userName}_ch5_quiz_record.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
    }
    
    // Event Listeners
    startQuizBtn.addEventListener('click', startQuiz);
    playAgainBtn.addEventListener('click', startQuiz);
    mainMenuBtn.addEventListener('click', showLoginScreen);
    
    viewRecordBtn.addEventListener('click', showRecordModal);
    closeBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);
    
    window.addEventListener('click', (event) => {
        if (event.target == recordModal) {
            recordModal.style.display = 'none';
        }
    });
});