export default function BloodLoader({ text = "Loading..." }) {
  return (<div className="blood-load" role="status"><div className="blood-drop"><i /></div><p>{text}</p></div>);
}
