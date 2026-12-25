
import { useState, forwardRef, useImperativeHandle } from "react";
import Title from "../Title";

const HeaderTitle = forwardRef((props, ref) => {
  const defaultMessage = "Please add books to your wishlist";
  const success_message = "*Book Added successfully to the list*";
  const delete_message = "*Notice: Book deleted from the list*";
  const Edit_message = "*Edit: Book name updated successfully*";
  const [subtitle, setSubtitle] = useState(defaultMessage);
  
  useImperativeHandle(ref, () => ({
    showSuccessMessage() {
      setSubtitle(success_message);

      setTimeout(() => {
        setSubtitle(defaultMessage);
      }, 3000);
    },

    showDeleteMessage() {
      setSubtitle(delete_message);

      setTimeout(() => {
        setSubtitle(defaultMessage);
      }, 3000);
    },

    showEditMessage() {
      setSubtitle(Edit_message);

      setTimeout(() => {
        setSubtitle(defaultMessage);
      }, 3000)
    }

  }));
  
  return (
    <div>
      <Title
        title="LIST OF THE BEST BOOKS OF 2025"
        subtitle={subtitle}
      />
    </div>
  );
});

export default HeaderTitle;
