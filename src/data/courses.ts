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
    titleAr: 'الإلكترونيات الرقمية',
    titleEn: 'Digital Electronics',
    url: 'https://omartarshan.github.io/Electronics/',
    themeClass: 'course-electronics',
    summary:
      'مرجع منظم للمحاضرات السبع من أنظمة العد والبوابات المنطقية والجبر البولياني حتى الترانزستور والدوائر المتكاملة والتوافقية.',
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
    titleAr: 'برمجة النوافذ بلغة C#',
    titleEn: 'C# Windows Forms',
    url: 'https://omartarshan.github.io/Windows-Form/',
    themeClass: 'course-winforms',
    summary:
      'شرح عملي لـ 21 أداة من الفصل الخامس حتى الثامن مع معاينة حية للأدوات وتحديات كتابة كود C# بتصحيح ذكي واختبارات شاملة.',
    highlights: [
      '21 أداة WinForms (Properties, Events, Methods)',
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
    titleAr: 'قواعد البيانات و SQL Server',
    titleEn: 'Database Systems & SQL',
    url: 'https://omartarshan.github.io/DataBase/',
    themeClass: 'course-database',
    summary:
      'مراجعة شاملة لمفاهيم DBMS ومخططات ERD وقواعد Mapping السبع وأوامر DDL/DML وSELECT وGROUP BY مع مختبر SQL تفاعلي.',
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
    titleAr: 'تطوير الويب (HTML, CSS & ASP.NET)',
    titleEn: 'Web Development',
    url: 'https://omartarshan.github.io/Web/',
    themeClass: 'course-web',
    summary:
      'ملخصات HTML5 و CSS3 ودمج المكونات، مع محرر HTML+CSS مباشر بتصحيح ذكي، و10 فيديوهات ASP.NET مضمّنة مع ملفات PDF.',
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
