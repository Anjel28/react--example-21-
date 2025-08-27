import React from 'react';

type Props ={
   message: string;
}

const LazyComponentC: React.FC<Props> =({message}) => {
    return<div>{message}</div>
}

export default LazyComponentC;