
import { Car } from 'lucide';
import Card from './Card';


const RightContent = (props) => {
  return (
    <div id="right" className='h-full w-3/4 rounded-2xl flex justify-start gap-4 overflow-x-auto'>
      {props.users.map(function(elem , idx)  {

        return <Card key={idx} id={idx} img={elem.img} intro={elem.intro} tag={elem.tag} />
      })}
    </div>
  )
}

export default RightContent