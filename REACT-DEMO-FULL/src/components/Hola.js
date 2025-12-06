import React from 'react';

const Hola = (props) => {
  console.log(props);
  return (
    <h1>Hello {props.name}! Also known as {props.aka}.</h1>
  );
};

export default Hola;