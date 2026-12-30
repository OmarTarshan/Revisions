export interface CourseItem {
  id: 'electronics' | 'winforms' | 'database' | 'web';
  code: string;
  titleAr: string;
  titleEn: string;
  url: string;
  themeClass: string;
  summary: string;
  highlights: string[];
  topics: string[];
}

export const COURSES: CourseItem[] = [
  {
    id: 'electronics',
    code: 'PHYS 201',
    titleAr: 'إلكترونيات رقمية',
    titleEn: 'Digital Electronics',
    url: 'https://omartarshan.github.io/Electronics/',
    themeClass: 'course-electronics',
    summary:
      'المحاضرات السبع كاملة من أنظمة العد والبوابات المنطقية والجبر البولياني لحد الترانزستور والدوائر المتكاملة والتوافقية.',
    highlights: [
      '7 محاضرات مشروحة مع عارض PDF مدمج',
      'ملخصات سريعة + بنك أسئلة (محلول وغير محلول)',
      'بطاقات مراجعة وقوانين + اختبارات تفاعلية',
      'ثنائي اللغة (عربي / إنجليزي) مع الوضع الليلي'
    ],
    topics: [
      'Number Systems',
      'Binary',
      'Logic Gates',
      'Boolean Algebra',
      'Transistor BJT',
      'IC 4011',
      'MUX / Combinational',
      'Question Bank PDF'
    ]
  },
  {
    id: 'winforms',
    code: 'IT 202',
    titleAr: 'ويندوز فورم',
    titleEn: 'Windows Forms',
    url: 'https://omartarshan.github.io/Windows-Form/',
    themeClass: 'course-winforms',
    summary:
      'شرح عملي لـ 21 أداة من الفصل الخامس للثامن مع معاينة حية وتحديات كتابة كود C# بتصحيح ذكي واختبارات شاملة.',
    highlights: [
      '21 أداة Windows Forms (Properties, Events, Methods)',
      'تحديات كتابة كود C# عملية بتصحيح مرن',
      'بطاقات مراجعة + محفوظات قبل الامتحان',
      'اختبارات تدريبية + امتحانان شاملان بتايمر'
    ],
    topics: [
      'Chapter 5-8',
      'TextBox / Button',
      'CheckBox / RadioButton',
      'ListBox / ComboBox',
      'Timer / ProgressBar',
      'OpenFileDialog',
      'PictureBox',
      'C# Coding Lab'
    ]
  },
  {
    id: 'database',
    code: 'IT 205',
    titleAr: 'قواعد البيانات (داتابيز)',
    titleEn: 'Database & SQL',
    url: 'https://omartarshan.github.io/DataBase/',
    themeClass: 'course-database',
    summary:
      'مراجعة كاملة للنظري و ERD وقواعد Mapping السبع وأوامر DDL/DML و SELECT و GROUP BY مع مختبر SQL عملي.',
    highlights: [
      'النظري و ERD + قواعد Mapping السبع',
      'مختبر SQL عملي لتنفيذ الاستعلامات وتصحيحها',
      'امتحان الميدتيرم (PDF محلول وغير محلول)',
      'قاموس مصطلحات + بطاقات + امتحانات شاملة'
    ],
    topics: [
      'ERD & DBMS',
      'Mapping Rules',
      'DDL & DML',
      'Constraints',
      'SELECT / WHERE',
      'GROUP BY / HAVING',
      'SQL Practice Lab',
      'Midterm PDF'
    ]
  },
  {
    id: 'web',
    code: 'IT 201',
    titleAr: 'مراجعة الويب',
    titleEn: 'Web (HTML, CSS & ASP.NET)',
    url: 'https://omartarshan.github.io/Web/',
    themeClass: 'course-web',
    summary:
      'ملخصات HTML و CSS ودمج المكونات، مع محرر كود مباشر بتصحيح ذكي، و10 فيديوهات ASP.NET مضمّنة مع ملفات PDF.',
    highlights: [
      'HTML5 & DOM + CSS3 & Box Model + Integration',
      'محرر HTML + CSS مباشر (منفصل أو ملف واحد)',
      '10 فيديوهات ASP.NET مضمّنة + 8 ملفات PDF للعرض والتحميل',
      'بطاقات ثلاثية الأبعاد + اختبارات وامتحان شامل'
    ],
    topics: [
      'HTML5 & Forms',
      'getElementById',
      'CSS Box Model',
      'Live Compiler',
      'ASP.NET Web Forms',
      'PostBack / IIS',
      'Master Pages',
      'Validation Controls'
    ]
  }
];
