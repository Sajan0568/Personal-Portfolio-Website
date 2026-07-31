export const siteConfig = {
  name:'Sajan Chhetri', brand:'SajanClicks', role:'AI Marketing Expert & Consultant', email:'mail@sajanclicks.com', phone:'+977 9701417023', location:'Bharatpur, Chitwan, Nepal', tagline:'Simple marketing. Smarter growth.', experience:'2+ years', clients:'14+', revenue:'Rs. 25L+', roi:'2.8x',
  services:[
    {slug:'ai-marketing-strategy', icon:'◎', title:'AI Marketing Strategy', short:'A simple plan to use AI in the right places and grow with less guesswork.', result:'A clear plan for better marketing.'},
    {slug:'content-automation', icon:'✦', title:'Content Automation', short:'Create useful content faster while keeping your brand voice warm and human.', result:'More content. Less stress.'},
    {slug:'ad-optimization', icon:'↗', title:'Ad Growth', short:'Improve your Meta and Google ads with better ideas, testing, and budget choices.', result:'Better ads. Better returns.'},
    {slug:'analytics-performance', icon:'⌁', title:'Analytics & Performance', short:'See what is working, what is not, and what to do next in plain language.', result:'Simple numbers. Clear next steps.'}
  ],
  testimonials:[
    {quote:'Sajan made our ads much clearer. We started getting better leads without wasting our budget.',name:'Aashish K.',role:'Online Store Owner, Kathmandu'},
    {quote:'He helped us plan one month of content in a few days. The ideas were simple and easy to use.',name:'Nisha P.',role:'Small Business Owner, Chitwan'},
    {quote:'I finally understand my numbers. Sajan explains everything in a friendly and simple way.',name:'Bibek R.',role:'Service Business Owner, Pokhara'}
  ],
  tools:['ChatGPT','Meta Ads','Google Ads','Canva AI','Google Analytics','Notion AI','Zapier','CapCut']
};
export type Service = typeof siteConfig.services[number];
