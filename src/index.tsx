import { title } from 'process'
import React from 'react'
import ReactDOM from 'react-dom/client'
import Header from './Header'
import Content from './Content'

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
// const App = () => {
//     return (
//         <div>
//             <h1>Hello world {getName()}</h1>
//             <p>
//                 Lorem ipsum, dolor sit amet consectetur adipisicing elit.
//                 Blanditiis delectus explicabo, at consectetur laborum iusto ad
//                 velit, suscipit corporis ea vero dicta expedita, a quasi
//                 provident enim! Quasi, quam eaque.
//             </p>
//         </div>
//     )
// }
// function getName() {
//     let a = 10
//     return a
// }

//Задача
// const Header = () => {
//     return <h1>Hello world</h1>
// }
// const Content = () => {
//     return (
//         <div>
//             <p>
//                 Lorem ipsum, dolor sit amet consectetur adipisicing elit.
//                 Blanditiis delectus explicabo, at consectetur laborum iusto ad
//                 velit, suscipit corporis ea vero dicta expedita, a quasi
//                 provident enim! Quasi, quam eaque.
//             </p>
//             <p>
//                 Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odit
//                 quisquam, itaque inventore aperiam temporibus id, harum libero
//                 rem, similique quod natus dolor voluptatem quasi iste. Suscipit
//                 quod repellat ipsa eum.
//             </p>
//         </div>
//     )
// }
// const App = () => {
//     return (
//         <div>
//             <Header />
//             <Content />
//         </div>
//     )
// }

// root.render(
//     <React.StrictMode>
//         <App />
//     </React.StrictMode>
// )

//24 УРОК

//Команда щоб позбутися зайвого <div>
// const Content = () => {
//     return (
//         //1 спосіб
//         <React.Fragment>
//             <p>
//                 Lorem ipsum, dolor sit amet consectetur adipisicing elit.
//                 Blanditiis delectus explicabo, at consectetur laborum iusto ad
//                 velit, suscipit corporis ea vero dicta expedita, a quasi
//                 provident enim! Quasi, quam eaque.
//             </p>
//             <p>
//                 Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odit
//                 quisquam, itaque inventore aperiam temporibus id, harum libero
//                 rem, similique quod natus dolor voluptatem quasi iste. Suscipit
//                 quod repellat ipsa eum.
//             </p>
//         </React.Fragment>
//     )
// }
const App = () => {
    return (
        //2 спосіб (замість <div> прописали <> </>)
        <>
            <Header title="App.js" num={10} />
            <Header title="React.js" />
            <Content p1="Hello world1" p2="Hello world2" bgColor="red" />
            <Content p1="Hello world3" p2="Hello world4" bgColor="purple" />
            <Content p1="Hello world3" p2="Hello world4" bgColor="yellow" />
        </>
    )
}

root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
)
