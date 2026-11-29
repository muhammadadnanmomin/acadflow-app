import fs from 'fs';
import path from 'path';
import { Resource, YouTubeVideo } from './types';

const DATA_DIR = path.join(process.cwd(), 'content');
const RESOURCES_FILE = path.join(DATA_DIR, 'resources.json');
const VIDEOS_FILE = path.join(DATA_DIR, 'videos.json');

function ensureFile(filePath: string) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([], null, 2));
  }
}

export function getAllResources(): Resource[] {
  ensureFile(RESOURCES_FILE);
  return JSON.parse(fs.readFileSync(RESOURCES_FILE, 'utf-8'));
}

export function saveResource(resource: Resource): void {
  ensureFile(RESOURCES_FILE);
  const resources = getAllResources();
  const index = resources.findIndex(r => r.id === resource.id);
  if (index >= 0) {
    resources[index] = resource;
  } else {
    resources.push(resource);
  }
  fs.writeFileSync(RESOURCES_FILE, JSON.stringify(resources, null, 2));
}

export function deleteResource(id: string): void {
  ensureFile(RESOURCES_FILE);
  const resources = getAllResources().filter(r => r.id !== id);
  fs.writeFileSync(RESOURCES_FILE, JSON.stringify(resources, null, 2));
}

export function getAllVideos(): YouTubeVideo[] {
  ensureFile(VIDEOS_FILE);
  return JSON.parse(fs.readFileSync(VIDEOS_FILE, 'utf-8'));
}

export function saveVideo(video: YouTubeVideo): void {
  ensureFile(VIDEOS_FILE);
  const videos = getAllVideos();
  const index = videos.findIndex(v => v.id === video.id);
  if (index >= 0) {
    videos[index] = video;
  } else {
    videos.push(video);
  }
  fs.writeFileSync(VIDEOS_FILE, JSON.stringify(videos, null, 2));
}

export function deleteVideo(id: string): void {
  ensureFile(VIDEOS_FILE);
  const videos = getAllVideos().filter(v => v.id !== id);
  fs.writeFileSync(VIDEOS_FILE, JSON.stringify(videos, null, 2));
}
