import React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  ImageIcon,
  Smile,
  X,
  Camera,
  Grid3X3,
  Crop,
  Hash,
  Menu,
} from "lucide-react";
import Link from "next/link";
import { Sidebar } from "@/components/sidebar";
import { toast, Toaster } from "sonner";
import { useRouter } from "next/router";

export default function CreatePost() {
  const route = useRouter();
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [selectedImagesFile, setSelectedImagesFile] = useState<File[]>([]);
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).map((file) =>
        URL.createObjectURL(file),
      );
      console.log(files);
      setSelectedImagesFile((prev) => [...prev, ...files]);
      setSelectedImages((prev) => [...prev, ...newImages]);
    }
  };

  const handleTagInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const tag = tagInput.trim().toLowerCase();
      if (tag && !tags.includes(tag) && tags.length < 10) {
        setTags([...tags, tag]);
        setTagInput("");
      }
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files).filter((file) =>
      file.type.startsWith("image/"),
    );
    if (files.length > 0) {
      const newImages = files.map((file) => URL.createObjectURL(file));
      setSelectedImages((prev) => [...prev, ...newImages]);
    }
  };

  const removeImage = (index: number) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const data = new FormData();
      data.set("caption", content);
      data.set("tags", JSON.stringify(tags));

      // Append each file individually
      selectedImagesFile.forEach((file) => {
        data.append("file", file);
      });

      // API call
      const response = await fetch("/api/post/create", {
        method: "POST",
        body: data,
      });
      const json = await response.json();
      console.log(json);
      if (!response.ok) {
        throw new Error(json.message);
      }

      route.push(`/posts/${json.post.id}`);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
      console.error("Error creating post:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-black text-white">
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      <div
        className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 lg:relative lg:translate-x-0 ${
          isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:block`}
      >
        <Sidebar />
      </div>
      <Toaster />
      <div className="flex-1 w-full lg:ml-0">
        <div className="sticky top-0 z-30 bg-black/90 backdrop-blur-md border-b border-gray-800">
          <div className="w-full px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
            <div className="max-w-4xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-4 my-0 opacity-0">
                <Button
                  variant="ghost"
                  size="sm"
                  className="lg:hidden text-white hover:bg-gray-800 p-2"
                  onClick={() => setIsMobileSidebarOpen(true)}
                >
                  <Menu className="w-5 h-5" />
                </Button>

                <Link href="/" className="hidden sm:block">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-gray-800"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
              <Button
                onClick={handleSubmit}
                disabled={
                  (!content.trim() && selectedImages.length === 0) || isLoading
                }
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 text-sm sm:text-base"
              >
                {isLoading ? "Posting..." : "Share"}
              </Button>
            </div>
          </div>
        </div>

        <div className="w-full px-3 sm:px-4 lg:px-6 py-4 sm:py-6">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader className="pb-4 px-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10 sm:w-12 sm:h-12">
                    <AvatarImage src="/diverse-woman-portrait.png" />
                    <AvatarFallback className="bg-blue-600 text-white">
                      JD
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-white text-sm sm:text-base">
                      John Doe
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400">@johndoe</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 sm:space-y-6 px-4 sm:px-6">
                <div className="space-y-4">
                  {selectedImages.length === 0 ? (
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      className={`relative border-2 border-dashed rounded-xl p-6 sm:p-12 text-center transition-all duration-300 ${
                        isDragging
                          ? "border-blue-500 bg-blue-500/10"
                          : "border-gray-600 hover:border-blue-500 hover:bg-blue-500/5"
                      }`}
                    >
                      <div className="flex flex-col items-center gap-3 sm:gap-4">
                        <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-blue-600/20 flex items-center justify-center">
                          <Camera className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500" />
                        </div>
                        <div>
                          <h3 className="text-base sm:text-lg font-semibold text-white mb-2">
                            Share a photo
                          </h3>
                          <p className="text-sm text-gray-400 mb-4 px-2">
                            Drag and drop your images here, or click to browse
                          </p>
                          <Button
                            onClick={triggerFileInput}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base"
                          >
                            <ImageIcon className="w-4 h-4 mr-2" />
                            Choose Photos
                          </Button>
                          <Input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleImageUpload}
                            className="hidden"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Label className="text-white font-semibold text-sm sm:text-base">
                          Your Photos
                        </Label>
                        <div className="flex items-center gap-1 sm:gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-gray-400 hover:text-white text-xs sm:text-sm p-1 sm:p-2"
                          >
                            <Grid3X3 className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-1" />
                            <span className="hidden sm:inline">Layout</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-gray-400 hover:text-white text-xs sm:text-sm p-1 sm:p-2"
                          >
                            <Crop className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-1" />
                            <span className="hidden sm:inline">Edit</span>
                          </Button>
                        </div>
                      </div>

                      <div
                        className={`grid gap-1 sm:gap-2 ${
                          selectedImages.length === 1
                            ? "grid-cols-1"
                            : selectedImages.length === 2
                              ? "grid-cols-1 sm:grid-cols-2"
                              : selectedImages.length === 3
                                ? "grid-cols-2 sm:grid-cols-3"
                                : "grid-cols-2"
                        }`}
                      >
                        {selectedImages.map((image, index) => (
                          <div
                            key={index}
                            className="relative group overflow-hidden rounded-lg"
                          >
                            <img
                              src={image || "/placeholder.svg"}
                              alt={`Selected ${index + 1}`}
                              className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                                selectedImages.length === 1
                                  ? "h-48 sm:h-64 lg:h-80"
                                  : selectedImages.length === 2
                                    ? "h-40 sm:h-48 lg:h-56"
                                    : "h-32 sm:h-40 lg:h-48"
                              }`}
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                            <Button
                              onClick={() => removeImage(index)}
                              size="sm"
                              variant="destructive"
                              className="absolute top-1 right-1 sm:top-2 sm:right-2 w-6 h-6 sm:w-8 sm:h-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-red-600/80 hover:bg-red-600"
                            >
                              <X className="w-3 h-3 sm:w-4 sm:h-4" />
                            </Button>
                            <div className="absolute bottom-1 left-1 sm:bottom-2 sm:left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <Badge
                                variant="secondary"
                                className="bg-black/60 text-white border-0 text-xs"
                              >
                                {index + 1} of {selectedImages.length}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div
                        onClick={triggerFileInput}
                        className="flex items-center justify-center gap-2 p-3 sm:p-4 border-2 border-dashed border-gray-600 rounded-lg hover:border-blue-500 hover:bg-blue-500/5 transition-colors cursor-pointer"
                      >
                        <ImageIcon className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
                        <span className="text-xs sm:text-sm text-gray-300">
                          Add more photos
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Textarea
                    placeholder="Write a caption..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="min-h-[80px] sm:min-h-[100px] bg-black border-gray-700 text-white placeholder:text-gray-500 resize-none text-sm sm:text-base"
                    maxLength={500}
                  />
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-gray-400">
                      {content.length}/500 characters
                    </span>
                    {content.length > 450 && (
                      <Badge
                        variant="outline"
                        className="text-yellow-500 border-yellow-500 text-xs"
                      >
                        {500 - content.length} left
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <Label
                    htmlFor="tags"
                    className="text-white flex items-center gap-2 text-sm sm:text-base"
                  >
                    <Hash className="w-4 h-4" />
                    Add Tags
                  </Label>
                  <Input
                    id="tags"
                    placeholder="Type a tag and press Enter"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleTagInput}
                    className="bg-black border-gray-700 text-white placeholder:text-gray-500 text-sm sm:text-base"
                    maxLength={30}
                  />
                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      {tags.map((tag, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="bg-blue-600/20 text-blue-400 border-blue-600/30 hover:bg-blue-600/30 transition-colors text-xs sm:text-sm"
                        >
                          #{tag}
                          <Button
                            onClick={() => removeTag(tag)}
                            size="sm"
                            variant="ghost"
                            className="ml-1 h-auto p-0 text-blue-400 hover:text-red-400"
                          >
                            <X className="w-2 h-2 sm:w-3 sm:h-3" />
                          </Button>
                        </Badge>
                      ))}
                    </div>
                  )}
                  <p className="text-xs text-gray-500">
                    {tags.length}/10 tags • Press Enter or comma to add tags
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 pt-4 border-t border-gray-800">
                  <div className="flex items-center gap-2 sm:gap-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-300 hover:bg-gray-800 text-xs sm:text-sm"
                    >
                      <Smile className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 mr-1 sm:mr-2" />
                      Emoji
                    </Button>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {tags.length > 0 && (
                      <Badge
                        variant="outline"
                        className="text-blue-400 border-blue-400 text-xs"
                      >
                        <Hash className="w-2 h-2 sm:w-3 sm:h-3 mr-1" />
                        {tags.length} tag{tags.length > 1 ? "s" : ""}
                      </Badge>
                    )}
                    {selectedImages.length > 0 && (
                      <Badge
                        variant="outline"
                        className="text-green-400 border-green-400 text-xs"
                      >
                        {selectedImages.length} photo
                        {selectedImages.length > 1 ? "s" : ""}
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-4 sm:mt-6 bg-gray-900/50 border-gray-800">
              <CardContent className="pt-4 sm:pt-6 px-4 sm:px-6">
                <h4 className="font-semibold text-white mb-3 text-sm sm:text-base">
                  Photo tips
                </h4>
                <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-gray-400">
                  <li>• Use natural lighting for the best results</li>
                  <li>• Try different angles and perspectives</li>
                  <li>• Keep your photos sharp and well-composed</li>
                  <li>• Tell a story with your images</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
