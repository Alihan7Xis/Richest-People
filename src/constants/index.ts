export interface Person {
  id: number;
  name: string;
  netWorth: string;
  company: string;
  image: string;
}

export const people: Person[] = [
  {
    id: 1,
    name: "Elon Musk",
    netWorth: "$342B",
    company: "Tesla, SpaceX",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/USAFA_Hosts_Elon_Musk_%28Image_1_of_17%29_%28cropped%29.jpg/330px-USAFA_Hosts_Elon_Musk_%28Image_1_of_17%29_%28cropped%29.jpg",
  },
  {
    id: 2,
    name: "Mark Zuckerberg",
    netWorth: "$216B",
    company: "Meta",
    image:
      "https://hips.hearstapps.com/hmg-prod/images/facebook-founder-and-ceo-mark-zuckerberg-delivers-the-news-photo-1740153091.pjpeg?crop=1xw:1xh;center,top&resize=980:*",
  },
  {
    id: 3,
    name: "Jeff Bezos",
    netWorth: "$215B",
    company: "Amazon",
    image:
      "https://assets.entrepreneur.com/content/3x2/2000/20150224165308-jeff-bezos-amazon.jpeg?format=pjeg&auto=webp&crop=16:9",
  },
  {
    id: 4,
    name: "Larry Ellison",
    netWorth: "$192B",
    company: "Oracle",
    image:
      "https://www.tennessean.com/gcdn/authoring/authoring-images/2024/10/30/PNAS/75947222007-oracle-larry-ellison-01.JPG?crop=5140,2891,x0,y203&width=3200&height=1800&format=pjpg&auto=webp",
  },
  {
    id: 5,
    name: "Bernard Arnault & family",
    netWorth: "$178B",
    company: "LVMH",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-lWKn576Ld078BFrTQXAH0Runo_nw6DOc8w&s",
  },
];
