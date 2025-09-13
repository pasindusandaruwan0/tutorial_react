import Card from './card';
import './index.css';
import MapComp from './MapComp';
import StateComp from './StateComp';
import EffectComp from './EffectComp';

function App(){
  return (
    <div >
      {/* <MapComp /> */}
      <Card uni="OUSL"  para ="this is one"/>
      <Card uni="NSBM" para = "this is two"/>
      {/* <StateComp/> */}
      {/* <EffectComp/> */}
  
    
    </div>
    
  );
}

export default App;