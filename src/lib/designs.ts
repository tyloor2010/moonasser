export type Design = {
  id: string;
  title: string;
  category: string;
  image: string;
};

// Add only Mohamed's approved artwork, using imported asset pointers.
export const designs: Design[] = [];