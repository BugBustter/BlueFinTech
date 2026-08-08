const fs = require('fs');
let content = fs.readFileSync('src/data/site.ts', 'utf8');

content = content.replace(/mode: "Hybrid"/g, 'mode: "Online"');
content = content.replace(/duration: "\d+ weeks"/g, 'duration: "4 weeks"');
content = content.replace(/weeks: \d+/g, 'weeks: 4');
content = content.replace(/mode: "Online" \| "Hybrid"/g, 'mode: "Online"');
content = content.replace('a: "All programs run online. A few tracks also offer a Hybrid option with optional in-person lab days in Bengaluru, Pune, Hyderabad and Chennai."', 'a: "All programs run completely online."');

fs.writeFileSync('src/data/site.ts', content);
