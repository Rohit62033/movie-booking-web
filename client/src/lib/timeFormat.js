const timeFormat =(mintues)=>{

  const hours = Math.floor(mintues/60);
  const minutesRemainder = mintues % 60;
  return `${hours}h ${minutesRemainder}m`
}

export default timeFormat