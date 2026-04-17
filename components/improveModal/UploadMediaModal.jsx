"use client";

import React, { useRef } from "react";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import Image from "next/image";

export default function UploadMediaModal(props) {
  const replaceVideoRefs = useRef({});

  const {
    open,
    onClose,
    mediaType,
    setMediaType,

    projectPhotos,
    handleRotatePhoto,
    handleRemovePhoto,
    photoInputRef,
    handleSelectPhotos,

    videos,
    videoInputRef,
    handleSelectVideo,
    handleRemoveVideo,
    handleChangeVideo,

    videoLink,
    setVideoLink,

    projectName,
    setProjectName,

    beforeImage,
    afterImage,
    beforeInputRef,
    afterInputRef,
    handleBeforeSelect,
    handleAfterSelect,
    handleRotateBeforeAfter,
    handleRemoveBeforeAfterImage,

    handleSaveMedia,
  } = props;

  const actionBtnSx = {
    position: "absolute",
    background: "#fff",
    width: 32,
    height: 32,
    borderRadius: "9px",
    padding: "4px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    "&:hover": {
      background: "#fff",
    },
  };

  const inputSx = {
    mb: 2,
    background: "#F7F7F7",
    borderRadius: "16px",
    "& fieldset": {
      border: "none",
    },
    "& .MuiInputBase-input": {
      fontFamily: "var(--flex)",
    },
    "& .MuiInputLabel-root": {
      fontFamily: "var(--flex)",
    },
  };

  const uploadBoxSx = {
    width: "100%",
    minHeight: 126,
    border: "1px dashed #8FB7FF",
    borderRadius: "18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
    cursor: "pointer",
    mb: 2,
    background: "#F8FAFF",
  };

  const fileRowSx = {
    background: "#F7F7F7",
    borderRadius: "14px",
    padding: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 1,
    border: "1px solid #ECECEC",
  };

  const renderUploadHint = (title, subtitle) => (
    <>
      <Box sx={{ width: 28, height: 28 }}>
        <Image
          width={24}
          height={24}
          alt="upload icon"
          src="/assets/svg/upload.svg"
        />
      </Box>

      <span
        style={{
          color: "#005BFE",
          fontSize: 14,
          fontFamily: "var(--flex)",
          marginTop: 4,
        }}
      >
        {title}
      </span>

      <span
        style={{
          color: "#8FB7FF",
          fontSize: 12,
          fontFamily: "var(--flex)",
        }}
      >
        {subtitle}
      </span>
    </>
  );

  const MediaThumb = ({
    item,
    onRemove,
    onRotateLeft,
    onRotateRight,
    width = 114,
    height = 102,
  }) => (
    <Box
      sx={{
        width,
        height,
        borderRadius: "12px",
        overflow: "hidden",
        position: "relative",
        background: "#f5f5f5",
        flex: "0 0 auto",
      }}
    >
      <img
        src={item.preview}
        alt=""
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `rotate(${item.rotation}deg)`,
        }}
      />

      <IconButton onClick={onRemove} sx={{ ...actionBtnSx, top: 5, right: 5 }}>
        <Image
          width={28}
          height={28}
          alt="remove icon"
          src="/assets/svg/remove.svg"
        />
      </IconButton>

      <IconButton
        onClick={onRotateLeft}
        sx={{ ...actionBtnSx, bottom: 5, left: 5 }}
      >
        <Image
          width={28}
          height={28}
          alt="rotate left icon"
          src="/assets/svg/rotate-left.svg"
        />
      </IconButton>

      <IconButton
        onClick={onRotateRight}
        sx={{
          ...actionBtnSx,
          bottom: 5,
          right: 5,
          transform: "rotateY(180deg)",
        }}
      >
        <Image
          width={28}
          height={28}
          alt="rotate right icon"
          src="/assets/svg/rotate-left.svg"
        />
      </IconButton>
    </Box>
  );

  const UploadTile = ({
    onClick,
    fullWidth = false,
    title = "Add images",
    subtitle = ".jpg only",
  }) => (
    <Box
      onClick={onClick}
      sx={{
        width: fullWidth ? "100%" : 114,
        height: fullWidth ? 126 : 102,
        border: "1px dashed #005BFE66",
        borderRadius: "12px",
        background: "#F9FBFF",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        cursor: "pointer",
        flex: fullWidth ? "1 1 100%" : "0 0 auto",
      }}
    >
      {renderUploadHint(title, subtitle)}
    </Box>
  );

  const renderVideoFileSection = () => {
    if (videos.length === 0) {
      return (
        <>
          <Box onClick={() => videoInputRef.current?.click()} sx={uploadBoxSx}>
            {renderUploadHint("Add videos", ".mp4 only")}
          </Box>

          <input
            ref={videoInputRef}
            type="file"
            hidden
            accept="video/*"
            onChange={handleSelectVideo}
          />
        </>
      );
    }

    return (
      <Box sx={{ mb: 2, display: "flex", flexDirection: "column", gap: 1 }}>
        {videos.map((item, index) => (
          <Box key={index} sx={fileRowSx}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                sx={{
                  bgcolor: "#fff",
                  padding: "8px",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image
                  width={20}
                  height={20}
                  alt="video icon"
                  src="/assets/svg/video.svg"
                />
              </Box>

              <Typography
                sx={{
                  fontSize: 15,
                  fontFamily: "var(--flex)",
                  color: "#222",
                  fontWeight: 500,
                }}
              >
                {item.name}
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Button
                onClick={() => replaceVideoRefs.current[index]?.click()}
                sx={{
                  minWidth: "unset",
                  padding: "6px 8px",
                  textTransform: "none",
                  fontSize: 14,
                  fontFamily: "var(--flex)",
                  color: "#2C58A8",
                  background: "#fff",
                  borderRadius: "12px",
                  "&:hover": {
                    background: "#fff",
                  },
                }}
              >
                Change
              </Button>

              <IconButton
                onClick={() => handleRemoveVideo(index)}
                sx={{
                  width: 28,
                  height: 28,
                  padding: 0.5,
                }}
              >
                <Box
                  sx={{
                    bgcolor: "#fff",
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 34,
                    height: 34,
                    padding: "5px",
                  }}
                >
                  <img
                    src="/assets/svg/trash2.svg"
                    alt="remove"
                    style={{ width: 20, height: 20 }}
                  />
                </Box>
              </IconButton>

              <input
                ref={(el) => {
                  replaceVideoRefs.current[index] = el;
                }}
                type="file"
                hidden
                accept="video/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleChangeVideo(index, file);
                  e.target.value = "";
                }}
              />
            </Box>
          </Box>
        ))}
      </Box>
    );
  };

  const renderPhotosSection = () => (
    <>
      <Box
        sx={{
          mb: 2,
          display: "flex",
          flexWrap: "wrap",
          gap: 1,
          alignItems: "flex-start",
        }}
      >
        {projectPhotos.map((item, index) => (
          <MediaThumb
            key={index}
            item={item}
            onRemove={() => handleRemovePhoto(index)}
            onRotateLeft={() => handleRotatePhoto(index, "left")}
            onRotateRight={() => handleRotatePhoto(index, "right")}
          />
        ))}

        <UploadTile
          onClick={() => photoInputRef.current?.click()}
          fullWidth={projectPhotos.length === 0}
        />
      </Box>

      <input
        ref={photoInputRef}
        type="file"
        hidden
        multiple
        accept="image/*"
        onChange={handleSelectPhotos}
      />
    </>
  );

  const renderBeforeAfterCard = ({
    label,
    image,
    type,
    inputRef,
    onSelect,
  }) => (
    <Box sx={{ mb: 2 }}>
      <Typography
        sx={{
          fontSize: 13,
          mb: 1,
          fontFamily: "var(--flex)",
          color: "#222",
        }}
      >
        {label}
      </Typography>

      <Box
        sx={{
          height: 120,
          borderRadius: "14px",
          overflow: "hidden",
          position: "relative",
          background: "#eef4ff",
          border: image ? "none" : "1px dashed #005BFE66",
        }}
      >
        {image ? (
          <>
            <img
              src={image.preview}
              alt={type}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `rotate(${image.rotation}deg)`,
              }}
            />

            <Button
              onClick={() => inputRef.current?.click()}
              sx={{
                position: "absolute",
                top: 8,
                right: 44,
                minWidth: "unset",
                padding: "4px 10px",
                textTransform: "none",
                fontSize: 12,
                fontFamily: "var(--flex)",
                color: "#005BFE",
                background: "#fff",
                borderRadius: "999px",
                "&:hover": {
                  background: "#fff",
                },
              }}
            >
              Change
            </Button>

            <IconButton
              onClick={() => handleRemoveBeforeAfterImage(type)}
              sx={{ ...actionBtnSx, top: 8, right: 8 }}
            >
              <Image
                width={28}
                height={28}
                alt="remove icon"
                src="/assets/svg/remove.svg"
              />
            </IconButton>

            <IconButton
              onClick={() => handleRotateBeforeAfter(type, "left")}
              sx={{ ...actionBtnSx, bottom: 8, left: 8 }}
            >
              <Image
                width={28}
                height={28}
                alt="rotate left icon"
                src="/assets/svg/rotate-left.svg"
              />
            </IconButton>

            <IconButton
              onClick={() => handleRotateBeforeAfter(type, "right")}
              sx={{
                ...actionBtnSx,
                bottom: 8,
                right: 8,
                transform: "rotateY(180deg)",
              }}
            >
              <Image
                width={28}
                height={28}
                alt="rotate right icon"
                src="/assets/svg/rotate-left.svg"
              />
            </IconButton>
          </>
        ) : (
          <Box
            onClick={() => inputRef.current?.click()}
            sx={{
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              cursor: "pointer",
              background: "#F9FBFF",
            }}
          >
            {renderUploadHint("Add images", ".jpg only")}
          </Box>
        )}
      </Box>

      <input
        ref={inputRef}
        type="file"
        hidden
        accept="image/*"
        onChange={onSelect}
      />
    </Box>
  );

  const renderBeforeAfterSection = () => (
    <>
      <TextField
        fullWidth
        label="Project name"
        value={projectName}
        onChange={(e) => setProjectName(e.target.value)}
        sx={inputSx}
      />

      {renderBeforeAfterCard({
        label: 'Add image for "Before"',
        image: beforeImage,
        type: "before",
        inputRef: beforeInputRef,
        onSelect: handleBeforeSelect,
      })}

      {renderBeforeAfterCard({
        label: 'Add image for "After"',
        image: afterImage,
        type: "after",
        inputRef: afterInputRef,
        onSelect: handleAfterSelect,
      })}
    </>
  );

  const renderMediaContent = () => {
    if (mediaType === "photos") return renderPhotosSection();
    if (mediaType === "videoFile") return renderVideoFileSection();

    if (mediaType === "videoLink") {
      return (
        <TextField
          fullWidth
          label="Video URL"
          placeholder="https://example.com/video"
          value={videoLink || ""}
          onChange={(e) => setVideoLink?.(e.target.value)}
          sx={inputSx}
        />
      );
    }

    if (mediaType === "beforeAfter") return renderBeforeAfterSection();

    return null;
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "32px",
          overflow: "visible",
          padding: "20px",
          maxWidth: "530px",
        },
      }}
    >
      <DialogContent sx={{ p: 0 }}>
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute",
            top: "-14px",
            right: "-14px",
            width: 36,
            height: 36,
            borderRadius: "14px",
            background: "#F1F1F1",
            border: "1px solid #E9E9E9",
            "&:hover": {
              background: "#F1F1F1",
            },
          }}
        >
          <CloseIcon />
        </IconButton>

        <Typography
          sx={{
            fontFamily: "var(--flex)",
            fontSize: 22,
            fontWeight: 500,
            color: "#222",
          }}
        >
          Upload Media
        </Typography>

        <Typography
          sx={{
            fontFamily: "var(--flex)",
            fontSize: 15,
            color: "#22222280",
            mb: 2,
          }}
        >
          Add media for your business profile...
        </Typography>

        <Box sx={{ height: 1, background: "#2222221A", mb: 2 }} />

        <FormControl
          fullWidth
          sx={{
            mb: 2,
            "& .MuiInputLabel-root": {
              transform: "translate(14px, 16px) scale(1)",
              fontFamily: "var(--flex)",
            },
            "& .MuiInputLabel-root.Mui-focused, & .MuiInputLabel-root.MuiInputLabel-shrink":
              {
                transform: "translate(14px, 0px) scale(0.75)",
                color: "#22222280",
              },
          }}
        >
          <InputLabel sx={{ fontSize: 13 }}>Media type</InputLabel>

          <Select
            value={mediaType}
            onChange={(e) => setMediaType(e.target.value)}
            IconComponent={KeyboardArrowDownIcon}
            sx={{
              background: "#F7F7F7",
              borderRadius: "14px",
              "& fieldset": {
                border: "none",
              },
              "& .MuiSelect-select": {
                fontFamily: "var(--flex)",
              },
            }}
          >
            <MenuItem sx={{ fontFamily: "var(--flex)" }} value="photos">
              Project photos
            </MenuItem>
            <MenuItem sx={{ fontFamily: "var(--flex)" }} value="videoFile">
              Video file
            </MenuItem>
            <MenuItem sx={{ fontFamily: "var(--flex)" }} value="videoLink">
              Video link
            </MenuItem>
            <MenuItem sx={{ fontFamily: "var(--flex)" }} value="beforeAfter">
              Before/After
            </MenuItem>
          </Select>
        </FormControl>

        {renderMediaContent()}

        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.5 }}>
          <Button
            onClick={onClose}
            sx={{
              height: 44,
              borderRadius: "14px",
              background: "#F7F7F7",
              color: "#005BFE",
              textTransform: "none",
              fontFamily: "var(--flex)",
              "&:hover": {
                background: "#F7F7F7",
              },
            }}
          >
            Cancel
          </Button>

          <Button
            onClick={handleSaveMedia}
            variant="contained"
            sx={{
              height: 44,
              borderRadius: "14px",
              background: "#005BFE",
              textTransform: "none",
              fontFamily: "var(--flex)",
              boxShadow: "none",
              "&:hover": {
                background: "#005BFE",
                boxShadow: "none",
              },
            }}
          >
            Save
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}