async function hijackedSvg2Pdf() {
    
}

async function loadImage(qrcode, name) {
    const posterSvg = await (await fetch("/SVGs/poster.svg")).text();
    const processedSvg = posterSvg
      .replace("{{STUDENT_NAME}}", name)
      .replace("https://placehold.co/321x321", qrcode);
    
    const svg = document.createElement("img");
}