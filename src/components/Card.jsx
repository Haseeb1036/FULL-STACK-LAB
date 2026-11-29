
 // Name: Your Name | Registration No: Your Reg No

function Card({ children, className = "" }) {

  return (
    <div className={`card ${className}`}>
      {children}
    </div>
  );
}

export default Card;
