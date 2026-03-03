
module.exports = {
  tabWidth: 4,
  semi: false,
  singleQuote: true,
  plugins: ['prettier-plugin-tailwindcss'],
  // Если классы все равно не сортрируются, добавь эту строку:
  tailwindAttributes: ['className'], 
  tailwindConfig: './app/globals.css',
};