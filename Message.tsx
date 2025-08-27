import React from 'react';

type MessageProps ={
    resource: {read: () => string};
}

const Message: React.FC<MessageProps> = ({resource}) => {
    const message = resource.read();
    return<h2>{message}</h2>
}

export default Message;