import axiosClient from "./axiosClient";

export const getCourses = (params = {}) =>
  axiosClient.get("/courses", { params }).then((res) => res.data);

export const getCourseBySlug = (slug) =>
  axiosClient.get(`/courses/${slug}`).then((res) => res.data);

export const getInstructors = () =>
  axiosClient.get("/instructors").then((res) => res.data);
