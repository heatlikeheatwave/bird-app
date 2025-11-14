import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@ui/carousel";
import Image from "next/image";

export async function BirdCard({
  query = "red tailed hawk",
}: {
  query?: string;
}) {
  const data = await fetch(
    `https://api.unsplash.com/search/photos?query=${query}&collection=24570853`,
    {
      headers: {
        Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`,
      },
    }
  );
  const photos = await data.json();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bird name</CardTitle>
        <CardDescription>Bird Description</CardDescription>
      </CardHeader>
      <CardContent className="m-4">
        <Carousel
          opts={{
            align: "center",
            loop: true,
          }}
          className="w-full max-w-sm"
        >
          <CarouselContent>
            {photos.results.map(photo => (
              <CarouselItem key={photo.id}>
                <Image
                  src={`${photo.urls?.regular}`}
                  width={300}
                  height={300}
                  objectFit="cover"
                  alt={photo.description ?? `Photo of ${query}`}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </CardContent>
      <CardFooter>
        <p>Card Footer</p>
      </CardFooter>
    </Card>
  );
}
