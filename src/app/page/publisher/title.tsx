import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
type TitleType = {
  OpenDialog: () => void;
};
export const Title: React.FC<TitleType> = (props) => {
  return (
    <div className="row">
      <div className="col-12">
        <div className="page_title_box d-flex align-items-center justify-content-between">
          <div className="page_title_left">
            <h3 className="f_s_30 f_w_700 text_white">Publishers</h3>
          </div>
          <span className="green_btn hover-pointer" onClick={props.OpenDialog}>
            <FontAwesomeIcon icon={faPlus} className="me-2" />
            New
          </span>
        </div>
      </div>
    </div>
  );
};
