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
      'Call ahead to confirm office hours.',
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
      'Call ahead to confirm office hours.',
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
      'General office hours are not published. Call (054) 299-2224 before visiting to confirm the current schedule.',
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
    const query = question.toLowerCase().replace(/[’']/g, '');
    const answers = [
      {
        match: /history|founded|established|how old|1984/,
        response:
          'The CTC crest displays the year 1984. The public portal does not provide a detailed school history or timeline. Contact CTC for more historical information.',
      },
      {
        match: /vision|mission|school values/,
        response:
          'The public CTC portal does not publish school-wide vision and mission statements. The crest carries the words “Knowledge, Skills, Discipline.” Contact CTC for its current approved statements.',
      },
      {
        match: /program|course|degree|study|major|offerings/,
        response:
          'CTC lists programs in Technical Education (BET, BTVTEd, and BTLEd), Criminology (BS Criminology), Business Management (BSOA and BSBA), and Information Technology (BSIT). See the Programs section for listed specializations.',
      },
      {
        match: /enroll|enrollment requirement|entrance requirement|admission document|documents.*enroll/,
        response:
          'The published entrance checklist includes: high school or Senior High School report card (F-138/SF9); Certificate of Good Moral Character; F-137 for graduates; PSA/NSO birth certificate copy; Certificate of Honorable Dismissal and Transcript of Records for transferees; 3 1×1, 2 2×2, and 5 passport-size photos; Police Clearance; NARCOM or NBI Clearance; and a Medical Examination Report. Confirm the current list with the Registrar before submitting.',
      },
      {
        match: /library.*(service|borrow|resource|book)|\b(borrow|borrowing|library services)\b/,
        response:
          'The public CTC portal does not list specific library services, borrowing rules, or research arrangements. Contact the school to confirm current library access and services.',
      },
      {
        match: /library|where.*library/,
        response:
          'The public CTC portal does not list the library room number. The campus is at Highway 1, Francia, Iriga City; ask the campus office for the current library location and access arrangements.',
      },
      {
        match: /registrar|where.*records office/,
        response:
          'The Registrar handles admission validation and academic records, but the public portal does not list the office room number. Call (054) 299-2224 to confirm where and when to visit.',
      },
      {
        match: /cashier|tuition|payment|school fee|fee schedule/,
        response:
          'The public portal does not list the Cashier’s Office room or current payment schedule. Call (054) 299-2224 to confirm payment instructions, balances, and office location.',
      },
      {
        match: /guidance|counsel|student wellbeing/,
        response:
          'The public CTC portal does not list the Guidance Office room or walk-in schedule. Contact CTC at (054) 299-2224 or ceguerairiga@gmail.com to ask about student support.',
      },
      {
        match: /student services|available services|what services|support services/,
        response:
          'The portal lists Registrar, Library, Guidance, Cashier, IT, and Admissions and Enrollment support. It also links to enrollment status, student information systems, and program information. Contact CTC to confirm current office services and locations.',
      },
      {
        match: /upcoming|activities|events|calendar/,
        response:
          'The public CTC portal currently lists no future activity dates. Check the Announcements section or contact the school for confirmed schedules.',
      },
      {
        match: /office hours|opening hours|business hours|when.*open|schedule|what time/,
        response:
          'General office hours are not published on the public CTC portal. Please call (054) 299-2224 before visiting to confirm the current schedule.',
      },
      {
        match: /grade|transcript|copy.*record|academic record|school record/,
        response:
          'Contact the Registrar to confirm the current steps, requirements, and fees for grades, transcripts, or certified records. Call (054) 299-2224; the full request process is not published online.',
      },
      {
        match: /inquiry|feedback|message|contact form|submit.*question/,
        response:
          'Use the inquiry form in the Contact section. Fill in your details and choose “Prepare inquiry” to open your email app with a message addressed to ceguerairiga@gmail.com. This static portal has no backend, so it does not send or store the inquiry.',
      },
      {
        match: /contact|phone|telephone|email|address|location/,
        response:
          'CTC is at Highway 1, Francia, Iriga City, Camarines Sur. Call (054) 299-2224 or email ceguerairiga@gmail.com. The Contact section also links to the official website and Facebook page.',
      },
      {
        match: /apply|application status|pre.?enrollment/,
        response:
          'CTC applicants can submit the appropriate pre-enrollment form and check application status through the official online portal. Approved applicants should check their email for portal instructions. Visit the official CTC website for the current enrollment process.',
      },
      {
        match: /portal|password|login|technical support/,
        response:
          'CTC provides online student and faculty systems. Follow the instructions provided by the school for access, and contact CTC if you need help. Never share your password in an inquiry.',
      },
    ];

    const answer = answers.find(({ match }) => match.test(query));
    return (
      answer?.response ??
      'I can answer questions about CTC history, vision and mission, programs, enrollment, offices, student services, activities, hours, records, and inquiries. Try one of the suggested questions.'
    );
  },
};
