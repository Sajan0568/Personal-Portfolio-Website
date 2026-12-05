export const siteConfig = {
  name:'Sajan Chhetri', brand:'SajanClicks', role:'AI Marketing Expert & Consultant', email:'mail@sajanclicks.com', phone:'+977 9701417023', location:'Bharatpur, Chitwan, Nepal', tagline:'Simple marketing. Smarter growth.',
  services:[
    {slug:'ai-marketing-strategy', icon:'◎', title:'Meta Ads & Lead Generation', short:'Build targeted advertising campaigns designed to attract potential customers and generate business enquiries.', result:'CAMPAIGN STRATEGY. BETTER LEADS.'},
    {slug:'content-automation', icon:'▣', title:'Websites & Landing Pages', short:'Create professional websites and conversion-focused landing pages that turn visitors into potential customers.', result:'BETTER EXPERIENCE. MORE ENQUIRIES.'},
    {slug:'ad-optimization', icon:'✦', title:'AI Marketing & Automation', short:'Use AI-powered workflows to simplify content creation, lead follow-ups, and repetitive marketing tasks.', result:'SMARTER WORKFLOWS. LESS MANUAL WORK.'},
    {slug:'analytics-performance', icon:'▥', title:'Marketing Strategy & Analytics', short:'Understand what’s working, identify opportunities, and make better marketing decisions using data.', result:'CLEAR INSIGHTS. BETTER DECISIONS.'}
  ],
  tools:['ChatGPT','Meta Ads','Google Ads','Canva AI','Google Analytics','Notion AI','Zapier','CapCut']
};
export type Service = typeof siteConfig.services[number];
