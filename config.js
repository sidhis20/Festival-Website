// Edit these with your S3 public image URLs. Each festival should have a unique image URL.
// Tip: After uploading to S3, make the object public (or use a CloudFront/public bucket policy)
// and paste the HTTPS URL here. Clicking a card opens the image in a new tab.

window.FESTIVALS = [
    // Replace the sample URLs with your real S3 object URLs
    { title: "Durga Puja", state: "West Bengal", imageUrl: "https://example-bucket.s3.amazonaws.com/durga-puja.jpg", accent: "pink", description: "Durga Puja is Kolkata’s grand celebration honoring Goddess Durga. Pandals, artistic idols, dhak beats, and cultural performances transform the city into a dazzling festival of lights and devotion." },
    { title: "Ganesh Chaturthi", state: "Maharashtra", imageUrl: "https://example-bucket.s3.amazonaws.com/ganesh-chaturthi.jpg", accent: "orange", description: "Ganesh Chaturthi marks the arrival of Lord Ganesha. Mumbai comes alive with vibrant mandals, aartis, modaks, and a grand visarjan procession to the chants of 'Ganpati Bappa Morya'." },
    { title: "Pongal", state: "Tamil Nadu", imageUrl: "https://example-bucket.s3.amazonaws.com/pongal.jpg", accent: "green", description: "Pongal is the harvest festival thanking Sun and nature. Families cook the sweet dish ‘Pongal’, decorate homes with kolam, and celebrate prosperity and new beginnings." },
    { title: "Onam", state: "Kerala", imageUrl: "https://example-bucket.s3.amazonaws.com/onam.jpg", accent: "violet", description: "Onam celebrates the homecoming of King Mahabali. Lavish pookalams, Onam Sadya (feast), Vallam Kali (boat race), and traditional dances like Thiruvathirakali mark the festivities." },
    { title: "Bihu", state: "Assam", imageUrl: "https://example-bucket.s3.amazonaws.com/bihu.jpg", accent: "pink", description: "Bihu is Assam’s seasonal festival trio—Rongali, Kongali, and Bhogali—featuring spirited Bihu dances, songs, and feasts that honor the agrarian cycle and community bonds." },
    { title: "Hornbill Festival", state: "Nagaland", imageUrl: "https://example-bucket.s3.amazonaws.com/hornbill.jpg", accent: "orange", description: "Known as the ‘Festival of Festivals’, Hornbill showcases Naga tribes’ heritage through folk dances, music, crafts, and cuisine, set against Nagaland’s scenic hills." }
];


