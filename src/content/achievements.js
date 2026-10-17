// ACHIEVEMENTS: to add one, copy the template below into the list, fill it in and save.
// It appears on the page automatically (featured first, then newest). No other file needs changing.
//
//   {
//     title: "Name of the achievement",           // required
//     organization: "Who issued / organised it",  // optional
//     date: "2026-03",                             // optional: "YYYY", "YYYY-MM" or "YYYY-MM-DD"
//     category: "Hackathon",                       // optional: filter buttons are built from these
//     description: "One or two honest sentences.", // optional
//     url: "https://...",                          // optional certificate / credential / proof link
//     image: "images/achievements/file.jpg",       // optional: file goes in public/images/achievements/
//     imageAlt: "Describe the image",              // required when `image` is set
//     featured: true                               // optional: true = highlighted and shown first
//   },
//
// The entries below come from the resume.
export const achievements = [
  {
    title: "Participated in Smart India Hackathon (SIH)",
    organization: "Smart India Hackathon",
    category: "Hackathon",
    description: "Took part with an automated pilgrimage crowd prediction system.",
    featured: true
  },
  {
    title: "100+ LeetCode problems solved",
    organization: "LeetCode",
    category: "Problem solving",
    description: "Algorithm and data-structure practice focused on arrays, strings and dynamic logic."
    // url: "https://leetcode.com/u/<your-username>/"  // add your profile link here
  }
];
