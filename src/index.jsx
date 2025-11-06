import React from 'react'
import { createRoot } from 'react-dom/client';

let Greet = () => <h1>Hello, world!<span>Second2</span></h1>

const domNode = document.getElementById('root');
const root = createRoot(domNode);
root.render(<Greet />);