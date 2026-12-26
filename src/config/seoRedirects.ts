// SEO 301 redirects: retired city/variant course pages → their main course page.
// Source: client SEO sheet ("Old URL (remove) / 301 / Redirect to").
//
// Most rows follow one shape: `/<course>-<city>` → `/<course>`, so they are kept
// grouped by destination course with only the varying suffix listed. One-off
// rows that don't fit that shape go in EXTRA_REDIRECTS.
//
// Loaded by next.config.ts → redirects(). Redirects run before routing, so they
// apply even while the old course rows still exist in the database.

type SeoRedirect = { source: string; destination: string };

const COURSE_VARIANT_GROUPS: { base: string; suffixes: string[] }[] = [
  {
    base: '/devops/devops-certification-training-telugu',
    suffixes: ['india', 'hyderabad', 'warangal', 'tirupati', 'vijayawada'],
  },
  {
    base: '/devops/devops-certification-training-kannada',
    suffixes: ['mysore', 'mangalore', 'bengaluru', 'belgaum', 'udupi'],
  },
  {
    base: '/agile-and-scrum/scrum-master-interview-ready-bootcamp',
    suffixes: [
      'kalyan-dombivli', 'hyderabad', 'tiruchirappalli', 'amravati', 'vijayawada', 'srinagar',
      'patna', 'mangalore', 'bhiwandi', 'ghaziabad', 'chandigarh', 'ulhasnagar', 'raipur',
      'mumbai', 'kolkata', 'jalandhar', 'warangal', 'visakhapatnam', 'vasai-virar', 'varanasi',
      'vadodara', 'ujjain', 'udaipur', 'tirunelveli', 'agra', 'thane', 'surat', 'solapur',
      'siliguri', 'sangli-miraj-kupwad', 'salem', 'saharanpur', 'ranchi', 'rajkot',
      'thiruvananthapuram', 'prayagraj', 'pimpri-chinchwad', 'noida', 'nellore', 'navi-mumbai',
      'nashik', 'nanded', 'nagpur', 'mysore', 'pune', 'mira-bhayandar', 'meerut', 'malegaon',
      'maheshtala', 'madurai', 'ludhiana', 'lucknow', 'loni', 'kota', 'moradabad', 'kochi',
      'kanpur', 'kalaburagi', 'jodhpur', 'jhansi', 'jamshedpur', 'jamnagar', 'jammu', 'jalgaon',
      'kolhapur', 'jabalpur', 'indore', 'hubli-dharwad', 'howrah', 'gwalior', 'guwahati',
      'gurgaon', 'guntur', 'gorakhpur', 'jaipur', 'firozabad', 'faridabad', 'dhanbad', 'delhi',
      'dehradun', 'cuttack', 'coimbatore', 'chhatrapati-sambhajinagar', 'chennai', 'gaya',
      'bhubaneswar', 'bhopal', 'bhilai', 'bhavnagar', 'bengaluru', 'belgaum', 'bareilly',
      'asansol', 'amritsar', 'bikaner', 'india', 'aligarh', 'ambattur', 'ajmer', 'ahmedabad',
      'durgapur',
    ],
  },
  {
    base: '/project-management/pmp-certification-with-pmp-exam-prep',
    suffixes: [
      'nashik', 'maheshtala', 'nanded', 'tiruchirappalli', 'ranchi', 'jabalpur', 'ghaziabad',
      'chhatrapati-sambhajinagar', 'belgaum', 'agra', 'kalyan-dombivli', 'rajkot',
      'thiruvananthapuram', 'visakhapatnam', 'chennai', 'india', 'bareilly', 'warangal',
      'madurai', 'kalaburagi', 'indore', 'gaya', 'ulhasnagar', 'ujjain', 'udaipur',
      'tirunelveli', 'vijayawada', 'vasai-virar', 'varanasi', 'vadodara', 'siliguri',
      'sangli-miraj-kupwad', 'salem', 'saharanpur', 'thane', 'surat', 'srinagar', 'solapur',
      'patna', 'noida', 'nellore', 'navi-mumbai', 'raipur', 'pune', 'prayagraj',
      'pimpri-chinchwad', 'mira-bhayandar', 'meerut', 'mangalore', 'malegaon', 'nagpur',
      'mysore', 'mumbai', 'moradabad', 'kolkata', 'kolhapur', 'kochi', 'kanpur', 'ludhiana',
      'lucknow', 'loni', 'kota', 'jammu', 'jalgaon', 'jalandhar', 'jaipur', 'jodhpur', 'jhansi',
      'jamshedpur', 'jamnagar', 'guwahati', 'gurgaon', 'guntur', 'gorakhpur', 'hyderabad',
      'hubli-dharwad', 'howrah', 'gwalior', 'delhi', 'dehradun', 'cuttack', 'coimbatore',
      'firozabad', 'faridabad', 'durgapur', 'dhanbad', 'bhiwandi', 'bhilai', 'bhavnagar',
      'bengaluru', 'chandigarh', 'bikaner', 'bhubaneswar', 'bhopal', 'aligarh', 'ajmer',
      'ahmedabad', 'asansol', 'amritsar', 'amravati', 'ambattur',
    ],
  },
  {
    base: '/agile-and-scrum/product-owner-interview-ready-bootcamp',
    suffixes: [
      'udaipur', 'salem', 'nellore', 'mangalore', 'kochi', 'ujjain', 'sangli-miraj-kupwad',
      'noida', 'jalandhar', 'guntur', 'cuttack', 'warangal', 'visakhapatnam', 'vijayawada',
      'vasai-virar', 'varanasi', 'vadodara', 'ulhasnagar', 'meerut', 'tirunelveli',
      'tiruchirappalli', 'thiruvananthapuram', 'thane', 'surat', 'srinagar', 'solapur',
      'siliguri', 'kolhapur', 'saharanpur', 'ranchi', 'rajkot', 'raipur', 'pune', 'prayagraj',
      'pimpri-chinchwad', 'patna', 'jalgaon', 'navi-mumbai', 'nashik', 'nanded', 'nagpur',
      'mysore', 'mumbai', 'moradabad', 'mira-bhayandar', 'gurgaon', 'malegaon', 'maheshtala',
      'madurai', 'ludhiana', 'lucknow', 'loni', 'kota', 'kolkata', 'dehradun', 'kanpur',
      'kalyan-dombivli', 'kalaburagi', 'jodhpur', 'jhansi', 'jamshedpur', 'jamnagar', 'jammu',
      'bhubaneswar', 'jaipur', 'jabalpur', 'indore', 'hyderabad', 'hubli-dharwad', 'howrah',
      'gwalior', 'guwahati', 'bhopal', 'gorakhpur', 'ghaziabad', 'gaya', 'firozabad',
      'faridabad', 'durgapur', 'dhanbad', 'delhi', 'bhiwandi', 'chandigarh', 'bikaner', 'bhilai',
      'bhavnagar', 'bengaluru', 'belgaum', 'bareilly', 'asansol', 'amritsar', 'amravati',
      'ambattur', 'aligarh', 'ajmer', 'ahmedabad', 'agra', 'india', 'chhatrapati-sambhajinagar',
      'coimbatore', 'chennai',
    ],
  },
  {
    base: '/project-management/project-manager-interview-ready-bootcamp',
    suffixes: [
      'vadodara', 'varanasi', 'surat', 'mysore', 'solapur', 'moradabad', 'lucknow', 'jamnagar',
      'kota', 'pimpri-chinchwad', 'gwalior', 'dhanbad', 'bhopal', 'ambattur', 'vasai-virar',
      'india', 'warangal', 'visakhapatnam', 'vijayawada', 'jhansi', 'srinagar', 'ulhasnagar',
      'ujjain', 'udaipur', 'tirunelveli', 'tiruchirappalli', 'thiruvananthapuram', 'thane',
      'hubli-dharwad', 'prayagraj', 'siliguri', 'sangli-miraj-kupwad', 'salem', 'saharanpur',
      'ranchi', 'rajkot', 'raipur', 'faridabad', 'mumbai', 'patna', 'noida', 'nellore',
      'navi-mumbai', 'nashik', 'nanded', 'nagpur', 'bikaner', 'loni', 'mira-bhayandar', 'meerut',
      'mangalore', 'malegaon', 'maheshtala', 'madurai', 'ludhiana', 'amritsar', 'jamshedpur',
      'kolkata', 'kolhapur', 'kochi', 'kanpur', 'kalyan-dombivli', 'kalaburagi', 'jodhpur',
      'ajmer', 'howrah', 'jammu', 'jalgaon', 'jalandhar', 'jaipur', 'jabalpur', 'indore',
      'hyderabad', 'durgapur', 'guwahati', 'gurgaon', 'guntur', 'gorakhpur', 'ghaziabad', 'gaya',
      'firozabad', 'bhubaneswar', 'delhi', 'dehradun', 'cuttack', 'coimbatore',
      'chhatrapati-sambhajinagar', 'chennai', 'chandigarh', 'amravati', 'bhiwandi', 'bhilai',
      'bhavnagar', 'bengaluru', 'belgaum', 'bareilly', 'asansol', 'ahmedabad', 'agra', 'aligarh',
      'pune',
    ],
  },
];

const EXTRA_REDIRECTS: SeoRedirect[] = [
  // Duplicate of the IIT Patna bootcamp (regular bootcamp page now 404).
  {
    source: '/devops/devops-interview-ready-bootcamp-cloned-1',
    destination: '/devops/devops-interview-ready-bootcamp-vishlesan-i-hub-iit-patna',
  },
];

export const SEO_REDIRECTS: SeoRedirect[] = [
  ...COURSE_VARIANT_GROUPS.flatMap(({ base, suffixes }) =>
    suffixes.map((suffix) => ({ source: `${base}-${suffix}`, destination: base })),
  ),
  ...EXTRA_REDIRECTS,
];
