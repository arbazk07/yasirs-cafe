export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  category: "food" | "ambiance" | "preparation";
}

export const galleryImages: GalleryImage[] = [
  {
    id: "1",
    url: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=1200&q=80",
    caption: "Freshly brewed chai",
    category: "food",
  },
  {
    id: "2",
    url: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=1200&q=80",
    caption: "Hot off the tawa",
    category: "preparation",
  },
  {
    id: "3",
    url: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=1200&q=80",
    caption: "Golden aloo paratha",
    category: "food",
  },
  {
    id: "4",
    url: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=1200&q=80",
    caption: "Aromatic masala chai",
    category: "food",
  },
  {
    id: "5",
    url: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=1200&q=80",
    caption: "Crispy samosas",
    category: "food",
  },
  {
    id: "6",
    url: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=1200&q=80",
    caption: "Fresh anda paratha",
    category: "preparation",
  },
  {
    id: "7",
    url: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=1200&q=80",
    caption: "Chicken paratha roll",
    category: "food",
  },
  {
    id: "8",
    url: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=1200&q=80",
    caption: "Kashmiri pink chai",
    category: "food",
  },
];
