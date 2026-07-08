export default function TabButton({children , onSelect}){
//document.querySelector('button').addEventListener('click' , () => 
function handleClick() {
console.log("handle click function .. ");
}
    return (
        <li>
        <button onClick={onSelect}>{children}</button>
        </li>
    );
}