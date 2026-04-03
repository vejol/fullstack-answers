const formatInThousands = value => {
  if (value < 1000) return value.toString();

  const formatted = (value / 1000).toFixed(1).replace(/\.0$/, '');
  return `${formatted}k`;
};

export default formatInThousands;
