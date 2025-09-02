import { useEffect, useRef, useState } from "react";
import { get } from "../service/http.service";
import { ContentTabs } from "../components/ContentTabs";
import { Loader } from "../components/Loader";
import { PostFeedSection } from "../components/posts/PostFeedSection";
import { InvalidPage } from "../components/InvalidPage";
import { UserCardSection } from "../components/card/UserCardSection";
import { AlbumGallerySection } from "../components/albums/AlbumGallerySection";

export const Home = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("users");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await get(activeTab);

        if (activeTab === "posts") {
          setData(res.slice(0, 10));
        } else {
          setData(res);
        }
      } catch (err) {
        console.error(`Failed to fetch ${activeTab} data`, err);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [activeTab]);

  return (
    <div className="home-page-container">
      <ContentTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {loading ? (
        <Loader />
      ) : activeTab === "users" ? (
        <UserCardSection users={data} />
      ) : activeTab === "posts" ? (
        <PostFeedSection posts={data} />
      ) : activeTab === "albums" ? (
        <AlbumGallerySection albums={data} />
      ) : (
        <InvalidPage />
      )}
    </div>
  );
};
