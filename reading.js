// reading.js - a week of reading
let sum = 0;
let bigDays = 0;
let averagePages = 0;
let days = 0;
let pages = 0;

for (let day = 1; day <= 7; day++) {
    if (day === 4) {
        continue;
    }
  const pages = 10 + day;
  sum = sum + pages // pages read during the week
  if (pages > 13) {
    bigDays = bigDays + 1 // number of days the student read over 13 pages
    continue;
}
}
averagePages = sum / 7
console.log(`The student has read more than 13 pages during ${bigDays} days`)
console.log(`The student has read ${sum} pages during the week`)
console.log (`The student has read ${averagePages} pages on average`)

while (pages < 200) {
    days++;
    pages += 15;
    console.log(pages)
}
console.log(`The student will read 200 pages in ${days} days`) 
// წესით მე-13 დღეს აქვს 195 გვერდი წაკითხული მაგრამ მემგონი 14 დღე უფრო სწორია 