import { ArrowRight, MessageSquare, Phone, Sparkles, Heart, ChevronLeft, ChevronRight } from "lucide-react";

export const ArrowForward = ({ className, size }: { className?: string; size?: number }) => <ArrowRight className={className} size={size} />;
export const ChatBubble = ({ className, size }: { className?: string; size?: number }) => <MessageSquare className={className} size={size} />;
export const AutoAwesome = ({ className, size }: { className?: string; size?: number }) => <Sparkles className={className} size={size} />;
export const Favorite = ({ className, size }: { className?: string; size?: number }) => <Heart className={className} size={size} />;
export const ChevronLeftIcon = ({ className, size }: { className?: string; size?: number }) => <ChevronLeft className={className} size={size} />;
export const ChevronRightIcon = ({ className, size }: { className?: string; size?: number }) => <ChevronRight className={className} size={size} />;
