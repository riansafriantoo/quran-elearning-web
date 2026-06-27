import axiosClient from "./axiosClient";

export const subscribeNewsletter = (payload) =>
  axiosClient.post("/leads/newsletter", payload);

export const submitContactForm = (payload) =>
  axiosClient.post("/leads/contact", payload);

export const requestTrial = (payload) =>
  axiosClient.post("/leads/trial", payload);

export const getTestimonials = (featuredOnly = true) =>
  axiosClient
    .get("/testimonials", { params: { featured: featuredOnly } })
    .then((res) => res.data);
