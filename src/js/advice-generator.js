async function generateAdvice() {
  try {
    const response = await fetch('https://api.adviceslip.com/advice', { cache: 'no-cache' }); // prevent 2s caching
    const data = await response.json();

    const advice = data.slip;

    document.getElementById("advice-number").textContent = `ADVICE #${advice.id}`;
    document.getElementById("advice-text").textContent = `“${advice.advice}”`;
  } catch (error) {
    console.error("Error fetching advice:", error);
    document.getElementById("advice-text").textContent = "⚠️ Oops! Couldn't load advice.";
  }
}