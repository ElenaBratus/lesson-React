import React from 'react'
import ReactDOM from 'react-dom/client'

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement)
//without jsx
// const el = React.createElement('h1', { id:  'title' }, 'Hello title')

//with jsx
//const a = 10
//const el = <h1 id="title">Hello Title, {a}</h1>
//React Element
// const el = (
//     <div>
//         <h1>Hello React</h1>
//         <p>
//             Lorem ipsum dolor sit amet consectetur, adipisicing elit. Magni,
//             expedita labore eum perspiciatis necessitatibus  quas dolor animi
//             eligendi molestiae, molestias nesciunt nisi, asperiores omnis
//             voluptas ut eius? Explicabo, repellat eos.
//         </p>
//     </div>
// )
// root.render(<React.StrictMode>{el}</React.StrictMode>)

//React Component
// function App() {
//     return (
//         <div>
//             <h1>Hello world</h1>
//             <p>
//                 Lorem ipsum, dolor sit amet consectetur adipisicing elit.
//                 Blanditiis delectus explicabo, at consectetur laborum iusto ad
//                 velit, suscipit corporis ea vero dicta expedita, a quasi
//                 provident enim! Quasi, quam eaque.
//             </p>
//         </div>
//     )
// }
//або
const App = () => {
    return (
        <div>
            <h1>Hello world</h1>
            <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Blanditiis delectus explicabo, at consectetur laborum iusto ad
                velit, suscipit corporis ea vero dicta expedita, a quasi
                provident enim! Quasi, quam eaque.
            </p>
        </div>
    )
}
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
)
