const validUrlConvert = (name) => {
  if (!name) return ''; // short-circuit if name is undefined/null/empty
  const url = name.toString().replace('', '-').replaceAll(',', '-').replaceAll('&', '-');
  return url;
}

export default validUrlConvert;
