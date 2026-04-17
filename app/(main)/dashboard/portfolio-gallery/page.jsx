"use client";

import React, { useEffect, useRef, useState } from "react";
import { Box, Button } from "@mui/material";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import Image from "next/image";
import styles from "./page.module.scss";
import UploadMediaModal from "@/components/improveModal/UploadMediaModal";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";

export default function PortfolioGalleryPage() {
  const [open, setOpen] = useState(false);
  const [mediaType, setMediaType] = useState("photos");

  // saved data
  const [projectPhotos, setProjectPhotos] = useState([]);
  const [videos, setVideos] = useState([]);
  const [videoLinks, setVideoLinks] = useState([]);
  const [videoLink, setVideoLink] = useState("");
  const [beforeAfter, setBeforeAfter] = useState([]);

  // temp modal data
  const [tempPhotos, setTempPhotos] = useState([]);
  const [tempVideos, setTempVideos] = useState([]);
  const [projectName, setProjectName] = useState("");
  const [beforeImage, setBeforeImage] = useState(null);
  const [afterImage, setAfterImage] = useState(null);

  const photoInputRef = useRef(null);
  const videoInputRef = useRef(null);
  const beforeInputRef = useRef(null);
  const afterInputRef = useRef(null);

  const openModal = () => setOpen(true);

  const resetModalState = () => {
    setTempPhotos([]);
    setTempVideos([]);
    setVideoLink("");
    setProjectName("");
    setBeforeImage(null);
    setAfterImage(null);
    setMediaType("photos");
  };

  const closeModal = () => {
    resetModalState();
    setOpen(false);
  };

  // Photos
  const handleSelectPhotos = (e) => {
    const selectedFiles = Array.from(e.target.files || []);

    const newFiles = selectedFiles.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      rotation: 0,
    }));

    setTempPhotos((prev) => [...prev, ...newFiles]);
    e.target.value = "";
  };

  const handleRotatePhoto = (index, direction) => {
    setTempPhotos((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              rotation:
                direction === "left" ? item.rotation - 90 : item.rotation + 90,
            }
          : item,
      ),
    );
  };

  const handleRemovePhoto = (index) => {
    setTempPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  // Video file
  const handleSelectVideo = (e) => {
    const selectedFiles = Array.from(e.target.files || []);

    const mapped = selectedFiles.map((file) => ({
      file,
      name: file.name,
      preview: URL.createObjectURL(file),
    }));

    setTempVideos((prev) => [...prev, ...mapped]);
    e.target.value = "";
  };

  const handleRemoveVideo = (index) => {
    setTempVideos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleChangeVideo = (index, file) => {
    setTempVideos((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              file,
              name: file.name,
              preview: URL.createObjectURL(file),
            }
          : item,
      ),
    );
  };

  // Before / After
  const handleBeforeSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setBeforeImage({
      file,
      preview: URL.createObjectURL(file),
      rotation: 0,
    });

    e.target.value = "";
  };

  const handleAfterSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAfterImage({
      file,
      preview: URL.createObjectURL(file),
      rotation: 0,
    });

    e.target.value = "";
  };

  const handleRotateBeforeAfter = (type, direction) => {
    const rotateValue = direction === "left" ? -90 : 90;

    if (type === "before" && beforeImage) {
      setBeforeImage((prev) => ({
        ...prev,
        rotation: prev.rotation + rotateValue,
      }));
    }

    if (type === "after" && afterImage) {
      setAfterImage((prev) => ({
        ...prev,
        rotation: prev.rotation + rotateValue,
      }));
    }
  };

  const handleRemoveBeforeAfterImage = (type) => {
    if (type === "before") setBeforeImage(null);
    if (type === "after") setAfterImage(null);
  };

  // Save
  const handleSaveMedia = () => {
    if (mediaType === "photos") {
      if (!tempPhotos.length) return;
      setProjectPhotos((prev) => [...prev, ...tempPhotos]);
      setTempPhotos([]);
    }

    if (mediaType === "videoFile") {
      if (!tempVideos.length) return;
      setVideos((prev) => [...prev, ...tempVideos]);
      setTempVideos([]);
    }

    if (mediaType === "videoLink") {
      if (!videoLink.trim()) return;

      setVideoLinks((prev) => [
        ...prev,
        {
          id: Date.now(),
          url: videoLink.trim(),
        },
      ]);

      setVideoLink("");
    }

    if (mediaType === "beforeAfter") {
      if (!projectName || !beforeImage || !afterImage) return;

      setBeforeAfter((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: projectName,
          before: beforeImage,
          after: afterImage,
        },
      ]);

      setProjectName("");
      setBeforeImage(null);
      setAfterImage(null);
    }

    setOpen(false);
  };

  const handleDeleteSavedPhoto = (index) => {
    setProjectPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDeleteSavedVideo = (index) => {
    setVideos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDeleteVideoLink = (id) => {
    setVideoLinks((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDeleteBeforeAfterCard = (id) => {
    setBeforeAfter((prev) => prev.filter((item) => item.id !== id));
  };

  const isEmpty =
    projectPhotos.length === 0 &&
    videos.length === 0 &&
    videoLinks.length === 0 &&
    beforeAfter.length === 0;

  useEffect(() => {
    Fancybox.bind("[data-fancybox]", {
      Thumbs: false,
      Toolbar: {
        display: ["close"],
      },
    });

    return () => Fancybox.destroy();
  }, []);

  const allVideos = [
    ...videos.map((item, index) => ({
      id: `file-${index}`,
      type: "file",
      name: item.name,
      preview: item.preview,
      onDelete: () => handleDeleteSavedVideo(index),
    })),
    ...videoLinks.map((item) => ({
      id: `link-${item.id}`,
      type: "link",
      name: item.url,
      url: item.url,
      onDelete: () => handleDeleteVideoLink(item.id),
    })),
  ];

  return (
    <Box className={styles.portfolioPage}>
      <Box className={styles.head}>
        <p className={styles.note}>Update and manage portfolio gallery</p>

        {!isEmpty && (
          <Button
            className={styles.notEmpty}
            startIcon={<AddCircleOutlineIcon />}
            onClick={openModal}
            sx={{
              background: "#005BFE14 !important",
            }}
          >
            Upload media
          </Button>
        )}
      </Box>

      {isEmpty ? (
        <Box className={styles.emptyState}>
          <Image
            src="/assets/svg/empty.svg"
            alt="empty"
            width={104}
            height={104}
          />
          <p className={styles.emptyText}>You don’t have any media yet.</p>

          <Button
            className={styles.uploadBtn}
            startIcon={<AddCircleOutlineIcon />}
            onClick={openModal}
          >
            Upload media
          </Button>
        </Box>
      ) : (
        <Box className={styles.filledContent}>
          {projectPhotos.length > 0 && (
            <Box className={styles.sectionBlock}>
              <span className={styles.sectionLabel}>PROJECT PHOTOS</span>

              <Box className={styles.gallery}>
                {projectPhotos.map((item, index) => (
                  <Box key={index} className={styles.imgCard}>
                    <img
                      src={item.preview}
                      alt="project"
                      className={styles.image}
                      style={{ transform: `rotate(${item.rotation}deg)` }}
                    />

                    <Box className={styles.overlay}>
                      <a
                        className={styles.viewBtn}
                        href={item.preview}
                        data-fancybox="photos"
                      >
                        <RemoveRedEyeIcon
                          sx={{ color: "#fff", fontSize: 18 }}
                        />
                      </a>
                      <button
                        className={styles.delBtn}
                        onClick={() => handleDeleteSavedPhoto(index)}
                      >
                        <Image
                          width={20}
                          height={20}
                          alt="del"
                          src="/assets/svg/trash3.svg"
                        />
                      </button>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          )}

          {allVideos.length > 0 && (
            <Box className={styles.sectionBlock}>
              <span className={styles.sectionLabel}>VIDEOS</span>

              <Box className={styles.videoList}>
                {allVideos.map((item) => (
                  <Box key={item.id} className={styles.videoRow}>
                    {item.type === "link" ? (
                      <Box className={styles.videoLeft}>
                        <Box className={styles.videoImg}>
                          <Image
                            src="/assets/svg/video.svg"
                            alt="video"
                            width={20}
                            height={20}
                          />
                        </Box>
                        <span>{item.name}</span>
                      </Box>
                    ) : (
                      <Box className={styles.videoLeft}>
                        <Box className={styles.videoImg}>
                          <Image
                            src="/assets/svg/video.svg"
                            alt="video"
                            width={20}
                            height={20}
                          />
                        </Box>
                        <span>{item.name}</span>
                      </Box>
                    )}

                    <Box className={styles.buttons}>
                      {item.type === "file" ? (
                        <a
                          href={item.preview}
                          data-fancybox="videos"
                          data-type="html5video"
                          className={styles.savedRemove}
                        >
                          <RemoveRedEyeIcon
                            sx={{ color: "#2C58A8", fontSize: 18 }}
                          />
                        </a>
                      ) : (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.savedRemove}
                        >
                          <RemoveRedEyeIcon
                            sx={{ color: "#2C58A8", fontSize: 18 }}
                          />
                        </a>
                      )}

                      <button
                        className={styles.savedRemove}
                        onClick={item.onDelete}
                      >
                        <Image
                          src="/assets/svg/trash.svg"
                          alt="video"
                          width={20}
                          height={20}
                        />
                      </button>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          )}

          {beforeAfter.length > 0 && (
            <Box className={styles.sectionBlock}>
              <span className={styles.sectionLabel}>BEFORE / AFTER</span>

              <Box className={styles.beforeAfterGrid}>
                {beforeAfter.map((item) => (
                  <Box key={item.id} className={styles.beforeAfterCard}>
                    <Box className={styles.cardTop}>
                      <p>
                        Name: <span>{item.name}</span>
                      </p>
                      <button
                        onClick={() => handleDeleteBeforeAfterCard(item.id)}
                      >
                        <img
                          src="/assets/svg/trash.svg"
                          alt="remove"
                          style={{ width: 20, height: 20 }}
                        />
                        Delete
                      </button>
                    </Box>

                    <Box className={styles.baImages}>
                      <Box className={styles.baImageWrap}>
                        <a
                          href={item.before.preview}
                          data-fancybox={`before-after-${item.id}`}
                        >
                          <img
                            src={item.before.preview}
                            alt="before"
                            className={styles.mediaPreview}
                            style={{
                              transform: `rotate(${item.before.rotation}deg)`,
                              cursor: "pointer",
                            }}
                          />
                        </a>

                        <span
                          className={`${styles.badgeTag} ${styles.beforeTag}`}
                        >
                          Before
                        </span>
                      </Box>

                      <Box className={styles.baImageWrap}>
                        <a
                          href={item.after.preview}
                          data-fancybox={`before-after-${item.id}`}
                        >
                          <img
                            src={item.after.preview}
                            alt="after"
                            className={styles.mediaPreview}
                            style={{
                              transform: `rotate(${item.after.rotation}deg)`,
                              cursor: "pointer",
                            }}
                          />
                        </a>

                        <span
                          className={`${styles.badgeTag} ${styles.afterTag}`}
                        >
                          After
                        </span>
                      </Box>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          )}
        </Box>
      )}

      <UploadMediaModal
        open={open}
        onClose={closeModal}
        mediaType={mediaType}
        setMediaType={setMediaType}
        projectPhotos={tempPhotos}
        handleRotatePhoto={handleRotatePhoto}
        handleRemovePhoto={handleRemovePhoto}
        photoInputRef={photoInputRef}
        handleSelectPhotos={handleSelectPhotos}
        videos={tempVideos}
        videoInputRef={videoInputRef}
        videoLink={videoLink}
        setVideoLink={setVideoLink}
        handleSelectVideo={handleSelectVideo}
        handleRemoveVideo={handleRemoveVideo}
        handleChangeVideo={handleChangeVideo}
        projectName={projectName}
        setProjectName={setProjectName}
        beforeImage={beforeImage}
        afterImage={afterImage}
        beforeInputRef={beforeInputRef}
        afterInputRef={afterInputRef}
        handleBeforeSelect={handleBeforeSelect}
        handleAfterSelect={handleAfterSelect}
        handleRotateBeforeAfter={handleRotateBeforeAfter}
        handleRemoveBeforeAfterImage={handleRemoveBeforeAfterImage}
        handleSaveMedia={handleSaveMedia}
      />
    </Box>
  );
}
