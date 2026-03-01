import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCourseData } from "./Store/appSlice";
import { mockCourses } from "./mockCourses";

function useGetCourseData() {
  const dispatch = useDispatch();
  const courseData = useSelector((state) => state.app.courses);

  function getData() {
    if (courseData.length !== 0) return;
    dispatch(setCourseData(mockCourses));
  }

  useEffect(() => {
    getData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return courseData;
}

function useIsProductInCart(id) {
  const cartData = useSelector((state) => state.app.cart);
  return Object.keys(cartData).includes(id);
}

function useIsProductInWishlist(id) {
  const wishlistData = useSelector((state) => state.app.wishlist);
  return Object.keys(wishlistData).includes(id);
}

export { useGetCourseData, useIsProductInCart, useIsProductInWishlist };
