
export type PropertyMedia = {
  src: string;
  alt: string;
  type: "image" | "video";
};

export type Property = {
  slug: string;
  id: string;
  project: string;
  title: string;
  configuration: string;
  area: number;
  floor: string;
  price: number;
  priceLabel: string;
  image: string;
  gallery: PropertyMedia[];
  videos: string[];
  description: string;
};

export const projectInformation = {
  name: "Nirala Estate Phase 1",
  developer: "Nirala World",
  address:
    "Plot No. GH-04, Tech Zone IV, Greater Noida West (Noida Extension), Uttar Pradesh, India",
  status: "Ready to Move",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Nirala+Estate+Phase+1+GH-04+Techzone+IV+Greater+Noida+West",
};

export const propertyAmenities = [
  { name: "Swimming Pool", category: "Recreation" },
  { name: "Kids' Swimming Pool", category: "Recreation" },
  { name: "Clubhouse", category: "Community" },
  { name: "Open Air Theatre", category: "Community" },
  { name: "Gymnasium", category: "Fitness" },
  { name: "Outdoor Gym", category: "Fitness" },
  { name: "Jogging Track", category: "Fitness" },
  { name: "Cycling Track", category: "Fitness" },
  { name: "Badminton Courts", category: "Sports" },
  { name: "Tennis Courts", category: "Sports" },
  { name: "Basketball Court", category: "Sports" },
  { name: "Children's Play Area", category: "Family" },
  { name: "Yoga & Meditation Garden", category: "Wellness" },
  { name: "Sculpture Garden", category: "Landscape" },
  { name: "Central Green", category: "Landscape" },
  { name: "Palm Gardens", category: "Landscape" },
  { name: "Podium Plaza", category: "Landscape" },

];

export const properties: Property[] = [
  {
    slug: "nirala-estate-t16-203",
    id: "T16-203",
    project: "Nirala Estate",
    title: "Spacious 3 BHK Apartment",
    configuration: "3 BHK",
    area: 1335,
    floor: "2nd Floor",
    price: 14000000,
    priceLabel: "₹1.40 Cr",
    image: "/images/T16-203.jpg",

    gallery: [
      {
        src: "/images/properties/T16-203/frame_001.jpg",
        alt: "Living room at Nirala Estate T16-203",
        type: "image",
      },
      {
        src: "/images/properties/T16-203/frame_002.jpg",
        alt: "Bedroom at Nirala Estate T16-203",
        type: "image",
      },
      {
        src: "/images/properties/T16-203/frame_003.jpg",
        alt: "Second bedroom at Nirala Estate T16-203",
        type: "image",
      },
      {
        src: "/images/properties/T16-203/frame_004.jpg",
        alt: "Kitchen at Nirala Estate T16-203",
        type: "image",
      },
      {
        src: "/images/properties/T16-203/frame_005.jpg",
        alt: "Bathroom at Nirala Estate T16-203",
        type: "image",
      },
      {
        src: "/images/properties/T16-203/frame_006.jpg",
        alt: "Balcony at Nirala Estate T16-203",
        type: "image",
      },
      {
        src: "/images/properties/T16-203/frame_007.jpg",
        alt: "Floor plan of Nirala Estate T16-203",
        type: "image",
      },
    ],

    videos: [
      "/videos/properties/T16-203.mp4",
    ],

    description:
      "Explore this 3 BHK apartment at Nirala Estate, offering 1,335 sq. ft. of living space. Contact our team for further details and to arrange a property visit.",
  },

  {
    slug: "nirala-estate-t2-1503",
    id: "T2-1503",
    project: "Nirala Estate",
    title: "2 BHK Apartment with Store",
    configuration: "2 BHK + Store",
    area: 955,
    floor: "Not specified",
    price: 9300000,
    priceLabel: "₹93 Lakh",
    image: "/images/T2-1503.png",

    gallery: [
      {
        src: "/images/properties/T2-1503/frame_001.jpg",
        alt: "Living room at Nirala Estate T2-1503",
        type: "image",
      },
      {
        src: "/images/properties/T2-1503/frame_002.jpg",
        alt: "Bedroom at Nirala Estate T2-1503",
        type: "image",
      },
      {
        src: "/images/properties/T2-1503/frame_003.jpg",
        alt: "Second bedroom at Nirala Estate T2-1503",
        type: "image",
      },
      {
        src: "/images/properties/T2-1503/frame_004.jpg",
        alt: "Kitchen at Nirala Estate T2-1503",
        type: "image",
      },
      {
        src: "/images/properties/T2-1503/frame_005.jpg",
        alt: "Bathroom at Nirala Estate T2-1503",
        type: "image",
      },
      {
        src: "/images/properties/T2-1503/frame_006.jpg",
        alt: "Balcony at Nirala Estate T2-1503",
        type: "image",
      },
      {
        src: "/images/properties/T2-1503/frame_007.jpg",
        alt: "Floor plan of Nirala Estate T2-1503",
        type: "image",
      },
    ],

    videos: [
      "/videos/properties/T2-1503.mp4",
    ],

    description:
      "Explore this 2 BHK apartment with an additional store room at Nirala Estate, offering 955 sq. ft. of living space. Contact our team for further details.",
  },

  {
    slug: "nirala-estate-t5-908",
    id: "T5-908",
    project: "Nirala Estate",
    title: "2 BHK Apartment with Store",
    configuration: "2 BHK + Store",
    area: 955,
    floor: "9th Floor",
    price: 9000000,
    priceLabel: "₹90 Lakh",
    image: "/images/T5-908.jpg",

    gallery: [
      {
        src: "/images/properties/T5-908/frame_001.jpg",
        alt: "Living room at Nirala Estate T5-908",
        type: "image",
      },
      {
        src: "/images/properties/T5-908/frame_002.jpg",
        alt: "Bedroom at Nirala Estate T5-908",
        type: "image",
      },
      {
        src: "/images/properties/T5-908/frame_003.jpg",
        alt: "Second bedroom at Nirala Estate T5-908",
        type: "image",
      },
      {
        src: "/images/properties/T5-908/frame_004.jpg",
        alt: "Kitchen at Nirala Estate T5-908",
        type: "image",
      },
      {
        src: "/images/properties/T5-908/frame_005.jpg",
        alt: "Bathroom at Nirala Estate T5-908",
        type: "image",
      },
      {
        src: "/images/properties/T5-908/frame_006.jpg",
        alt: "Balcony at Nirala Estate T5-908",
        type: "image",
      },
      {
        src: "/images/properties/T5-908/frame_007.jpg",
        alt: "Floor plan of Nirala Estate T5-908",
        type: "image",
      },
    ],

    videos: [
      "/videos/properties/T5-908.mp4",
    ],

    description:
      "Explore this 2 BHK apartment with an additional store room at Nirala Estate, situated on the 9th floor and offering 955 sq. ft. of living space.",
  },

  {
    slug: "nirala-estate-t5-708",
    id: "T5-708",
    project: "Nirala Estate",
    title: "2 BHK Apartment with Store",
    configuration: "2 BHK + Store",
    area: 955,
    floor: "7th Floor",
    price: 9000000,
    priceLabel: "₹90 Lakh",
    image: "/images/T5-708.png",

    gallery: [
      {
        src: "/images/properties/T5-708/frame_001.jpg",
        alt: "Living room at Nirala Estate T5-708",
        type: "image",
      },
      {
        src: "/images/properties/T5-708/frame_002.jpg",
        alt: "Bedroom at Nirala Estate T5-708",
        type: "image",
      },
      {
        src: "/images/properties/T5-708/frame_003.jpg",
        alt: "Second bedroom at Nirala Estate T5-708",
        type: "image",
      },
      {
        src: "/images/properties/T5-708/frame_004.jpg",
        alt: "Kitchen at Nirala Estate T5-708",
        type: "image",
      },
      {
        src: "/images/properties/T5-708/frame_005.jpg",
        alt: "Bathroom at Nirala Estate T5-708",
        type: "image",
      },
      {
        src: "/images/properties/T5-708/frame_006.jpg",
        alt: "Balcony at Nirala Estate T5-708",
        type: "image",
      },
      {
        src: "/images/properties/T5-708/frame_007.jpg",
        alt: "Floor plan of Nirala Estate T5-708",
        type: "image",
      },
    ],

    videos: [
      "/videos/properties/T5-708.mp4",
    ],

    description:
      "Explore this 2 BHK apartment with an additional store room at Nirala Estate, situated on the 7th floor and offering 955 sq. ft. of living space.",
  },
];

export function getPropertyBySlug(slug: string) {
  return properties.find((property) => property.slug === slug);
}
