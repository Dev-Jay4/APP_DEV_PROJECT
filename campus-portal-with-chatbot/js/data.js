window.CTC = {
  colleges: [
    {
      name: 'College of Technical Education',
      programs: [
        {
          name: 'Bachelor of Engineering Technology',
          abbr: 'BET',
          specializations: [
            'Automotive Technology',
            'Electronics Technology',
            'Electrical Technology',
          ],
        },
        {
          name: 'Bachelor of Technical Vocational Teacher Education',
          abbr: 'BTVTEd',
          specializations: [
            'Automotive Technology',
            'Electronics Technology',
            'Electrical Technology',
            'Food and Service Management',
            'Computer Hardware Servicing',
          ],
        },
        {
          name: 'Bachelor of Technology and Livelihood Education',
          abbr: 'BTLEd',
          specializations: [
            'Home Economics',
            'Industrial Arts',
            'Information and Communication Technology',
          ],
        },
      ],
    },
    {
      name: 'College of Criminology',
      programs: [
        {
          name: 'Bachelor of Science in Criminology',
          abbr: 'BS Criminology',
        },
      ],
    },
    {
      name: 'College of Business Management and Information Technology',
      programs: [
        {
          name: 'Bachelor of Science in Office Administration',
          abbr: 'BSOA',
        },
        {
          name: 'Bachelor of Science in Business Administration',
          abbr: 'BSBA',
          specializations: ['Marketing Management'],
        },
        {
          name: 'Bachelor of Science in Information Technology',
          abbr: 'BSIT',
        },
      ],
    },
  ],

  announcements: [
    {
      category: 'Academics',
      date: '03 Oct 2026',
      title: 'CLE Passers, August 2026',
      excerpt:
        "CTC's College of Criminology congratulates 28 new Registered Criminologists after the August 2026 licensure examination.",
      image: 'criminology.jpg',
      details:
        'CTC congratulates 28 new Registered Criminologists who passed the August 2026 examination.',
    },
    {
      category: 'Academics',
      date: '03 Oct 2026',
      title: 'Regional 4th placer in the CLE',
      excerpt:
        'The CTC community celebrates Nikko M. Esmele, RCrim, for placing fourth in the region.',
      image: 'award.jpg',
      details:
        'Nikko M. Esmele placed fourth in the region with a 91.45% average.',
    },
    {
      category: 'Enrollment',
      date: '13 Aug 2026',
      title: 'Enroll Now at Ceguera Technological Colleges!',
      excerpt:
        "Explore CTC's degree offerings in technical education, criminology, business, and information technology.",
      image: 'enrollment.jpg',
      details:
        'Explore programs and enrollment instructions through the CTC online portal.',
    },
    {
      category: 'Enrollment',
      date: '13 Aug 2026',
      title: 'College uniform guide',
      excerpt:
        'Refer to the official uniform guide for the prescribed design and wearing guidelines.',
      image: 'uniform.jpg',
      details:
        'Refer to the official uniform image for design and wearing guidelines.',
    },
  ],

  services: [
    [
      "Registrar's Office",
      'Enrollment validation, student records, and academic documents.',
      'Contact the Registrar to confirm current steps for transcripts, grades, and certified records.',
      'CTC campus',
      'School hours are Monday–Sunday, 7:00 AM–5:30 PM. Confirm Registrar availability before visiting.',
    ],
    [
      'Library',
      'Learning resources, access, and borrowing arrangements.',
      'Contact the school to confirm current library access, research support, and borrowing arrangements.',
      'CTC campus',
      'Hours are not published online.',
    ],
    [
      'Guidance Office',
      'Student guidance and support inquiries.',
      'Contact CTC to confirm the right person and current student support arrangements.',
      'CTC campus',
      'School hours are Monday–Sunday, 7:00 AM–5:30 PM. Confirm Guidance Office availability before visiting.',
    ],
    [
      "Cashier's Office",
      'Payment and enrollment-fee questions.',
      'Ask the school for current payment schedules, balances, and receipt instructions.',
      'CTC campus',
      'Schedules are not published online.',
    ],
    [
      'Information Technology Office',
      'Help with online student systems.',
      'Follow school instructions for portal access. Never share your password in an inquiry.',
      'Online portal support',
      'Support hours are not published online.',
    ],
    [
      'Admissions and Enrollment',
      'Pre-admission forms and enrollment guidance.',
      'Applicants can submit a pre-enrollment form and check application status online.',
      'CTC online portal and campus',
      'Contact CTC for current enrollment dates.',
    ],
  ],

  faqs: [
    [
      'What documents are listed for enrollment?',
      'CTC lists a high school or SHS report card, Certificate of Good Moral Character, F-137 for graduates, birth certificate copy, clearances, medical exam report, and ID photos. Transferees also need a Certificate of Honorable Dismissal and Transcript of Records. Confirm the current checklist with the Registrar.',
    ],
    [
      'How do I request grades or other records?',
      'Contact the Registrar to confirm the current steps, requirements, and fees for grades, transcripts, or certified records.',
    ],
    [
      'What are CTC office hours?',
      'Listed school hours are Monday–Sunday, 7:00 AM–5:30 PM. Individual office schedules may vary; call (054) 299-2224 to confirm before visiting.',
    ],
  ],

  chatTopics: [
    'What is CTC\'s history?',
    'What are the vision and mission?',
    'What programs does CTC offer?',
    'Where is the Registrar\'s Office?',
    'What are the enrollment requirements?',
    'Where is the school library?',
    'What library services are available?',
    'Where is the Cashier\'s Office?',
    'How can I contact CTC?',
    'What student services are available?',
    'Where is the Guidance Office?',
    'What are the upcoming activities?',
    'What are the office hours?',
    'How can I get a copy of my grades?',
    'How can I submit an inquiry or feedback?',
  ],

  getAnswer(question) {
    const query = question.toLowerCase().replace(/[’']/g, '').replace(/[^\p{L}\p{N}\s]/gu, ' ');
    const answers = [
      {
        match: /history|founded|established|how old|1984/,
        response:
          'CTC history\n• The official crest displays the year 1984.\n• The public portal does not include a full school history or timeline.',
      },
      {
        match: /vision|mission|school values/,
        response:
          'VISION\n“The Ceguera Technological Colleges sees itself as an excellent for higher, technical and K-12 basic education and accredited center for nominal training and competency assessment.”\n\nMISSION\n“The Ceguera Technological Colleges dedicates itself to the enhancement of a progressive way of life of the people in the service area through its institutional program deliveries.”\n\nCTC crest: Knowledge · Skills · Discipline.',
      },
      {
        match: /program|course|degree|study|major|offerings/,
        response:
          'CTC programs\n• Technical Education: BET, BTVTEd, BTLEd\n• Criminology: BS Criminology\n• Business Management: BSOA, BSBA\n• Information Technology: BSIT\nSee the Programs section for specializations.',
      },
      {
        match: /enroll|enrollment requirement|entrance requirement|admission document|documents.*enroll/,
        response:
          'ENROLLMENT CHECKLIST\n• High school or SHS report card (F-138/SF9)\n• Certificate of Good Moral Character\n• F-137 for graduates\n• PSA birth certificate copy\n• 3 1×1, 2 2×2, and 5 passport-size photos\nTransferees also need a Certificate of Honorable Dismissal and Transcript of Records. Confirm the current checklist with the Registrar.',
      },
      {
        match: /library.*(service|borrow|resource|book)|\b(borrow|borrowing|library services)\b/,
        response:
          'LIBRARY SERVICES\nThe portal lists learning resources, access, and borrowing arrangements. Contact CTC to confirm current access, research support, and borrowing details.',
      },
      {
        match: /library|where.*library/,
        response:
          'LIBRARY LOCATION\nThe portal does not list the library room number. The campus is at Highway 1, Francia, Iriga City. Ask the campus office to confirm the library location and access arrangements.',
      },
      {
        match: /registrar|where.*records office/,
        response:
          'REGISTRAR’S OFFICE\n1. Enter through the gate and turn right.\n2. At the CSS area, turn left.\n3. At the swinging chairs, turn right.\nThe Registrar’s Office is at Window 1.',
      },
      {
        match: /cashier|tuition|payment|school fee|fee schedule/,
        response:
          'CASHIER’S OFFICE\nLocated near the Registrar’s Office. Contact CTC for current payment instructions, balances, and office availability.',
      },
      {
        match: /guidance|counsel|student wellbeing/,
        response:
          'GUIDANCE OFFICE\nLocated near the Registrar’s Office.\nFor student support, call (054) 299-2224 or email ceguerairiga@gmail.com.',
      },
      {
        match: /student services|available services|what services|support services/,
        response:
          'STUDENT SERVICES\n• Registrar: enrollment validation and academic records\n• Library: learning resources and borrowing arrangements\n• Guidance: student support\n• Cashier: payment and enrollment-fee questions\n• IT: online student systems\n• Admissions and Enrollment: pre-enrollment and application status\nContact CTC to confirm current services and office locations.',
      },
      {
        match: /upcoming|activities|events|calendar/,
        response:
          'UPCOMING ACTIVITIES\nThe Announcements section currently shows no future activity dates. Check it for updates or contact CTC for confirmed schedules.',
      },
      {
        match: /office hours|opening hours|business hours|when.*open|schedule|what time/,
        response:
          'SCHOOL HOURS\nMonday–Sunday\n7:00 AM–5:30 PM\nIndividual office schedules may vary. Call (054) 299-2224 to confirm before visiting.',
      },
      {
        match: /grade|transcript|copy.*record|academic record|school record/,
        response:
          'GRADES AND RECORDS\nThe Registrar handles student records and academic documents. Contact the office to confirm the request steps, requirements, and fees.\nPhone: (054) 299-2224\nThe full process is not published online.',
      },
      {
        match: /inquiry|feedback|message|contact form|submit.*question/,
        response:
          'SEND AN INQUIRY\n1. Open the Contact section and complete the form.\n2. Choose “Prepare inquiry” to open your email app.\nThe message is addressed to ceguerairiga@gmail.com. This portal does not send or store it.',
      },
      {
        match: /contact|phone|telephone|email|address|location/,
        response:
          'CONTACT CTC\nAddress: Highway 1, Francia, Iriga City, Camarines Sur\nPhone: (054) 299-2224\nEmail: ceguerairiga@gmail.com\nThe Contact section links to the official website and Facebook page.',
      },
      {
        match: /apply|application status|pre.?enrollment/,
        response:
          'APPLY TO CTC\n1. Submit the appropriate pre-enrollment form through the online portal.\n2. Check your application status online.\nApproved applicants should check their email for portal instructions. Visit the official CTC website for the current process.',
      },
      {
        match: /portal|password|login|technical support/,
        response:
          'PORTAL HELP\nCTC provides online student and faculty systems. Follow the school’s access instructions and contact CTC if you need help.\nKeep your password private; do not include it in an inquiry.',
      },
    ];

    const answer = answers.find(({ match }) => match.test(query));
    return (
      answer?.response ??
      'I can help with CTC history, vision and mission, programs, enrollment, offices, student services, activities, school hours, records, and inquiries.\nChoose a suggested question or try asking about one of these topics.'
    );
  },
};
