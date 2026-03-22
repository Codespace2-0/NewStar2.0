import { assets } from "../assets/assets";

export const addPdfLogo = (doc, y = 10) => {
  const logo = assets.logo1 || assets.logo2;

  if (!logo) {
    return;
  }

  try {
    const xPosition = doc.internal.pageSize.width - 50;
    doc.addImage(logo, "PNG", xPosition, y, 40, 20);
  } catch (error) {
    console.warn("Skipping PDF logo because it could not be added.", error);
  }
};
