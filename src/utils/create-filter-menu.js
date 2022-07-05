/**
 * Takes a collection and returns list of filters based on cat data
 *
 * @param {Array} collection The 11ty collection
 * @returns {Array} filters
 */
module.exports = (collection) => {
  const filters = [];

  let i = 0;
  while (i < collection.length) {
    for (const key in collection[i].data.cat) {
      if (collection[i].data.cat.hasOwnProperty(key)) {
        if (filters.indexOf(collection[i].data.cat[key].toLowerCase()) === -1) {
          filters.push(collection[i].data.cat[key].toLowerCase());
        }
      }
    }
    i++;
  }

  filters.sort();
  filters.unshift("alle");

  let menuMarkup = '<ul id="filter-menu" class="inline-flex flex-wrap gap-x-4">';
  for (let el = 0; el < filters.length; el++) {
    menuMarkup += `<li><button class="uppercase leading-none" id="${filters[el]}">${filters[el]}</button></li>`;
  }
  menuMarkup += "</ul>";

  return menuMarkup;
};
