import { SvgXml } from 'react-native-svg';

const ImageSvg = () => (
  <SvgXml fill="#D2691E" xml={`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
  <path fill="#F4A460" d="M32 8C24 8 18 12 14 18C10 24 10 30 12 36C14 42 18 46 24 48C22 52 20 56 20 60C20 62 22 64 26 64C28 64 30 63 32 63C34 63 36 64 38 64C42 64 44 62 44 60C44 56 42 52 40 48C46 46 50 42 52 36C54 30 54 24 50 18C46 12 40 8 32 8Z"/>
  <ellipse  cx="32" cy="32" rx="12" ry="8" opacity="0.3"/>
  <ellipse  cx="28" cy="28" rx="6" ry="4" opacity="0.3"/>
  <ellipse  cx="36" cy="36" rx="6" ry="4" opacity="0.3"/>
</svg>`} width="40" height="40" />
);

export { ImageSvg }