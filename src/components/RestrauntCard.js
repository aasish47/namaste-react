const RestrauntCard = (props) => {

  const {resData} = props;

  // const {
  //   resName,
  //   cuisine,
  //   resPicture,
  //   rating
  // } = restaurants;
//   console.log(resData);
  return (
    <div className="res-card" style={{ backgroundColor: "#f0f0f0" }}>
      <img
        className="res-logo"
        src={resData.resPicture}
      />
      <div className="res-body">
        <h3 className="res-title">{resData.resName}</h3>
        <div className="res-body-head">
          <h6>{resData.cuisine}</h6>
        </div>
        <div className="res-body-desc">
          <h6 className="res-rating" style={{ padding: "4px", color: "green" }}>{resData.rating}</h6>
          <button className="res-card-btn">Quick View</button>
        </div>
        <button className="res-card-check-btn">Check Restaurant</button>
      </div>
    </div>
  );
};

export default RestrauntCard;