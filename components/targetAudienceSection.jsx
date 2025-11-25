import Container from "@/reusableComponents/spacing";
import GridSection from "@/reusableComponents/GridWrapperAdvance";
import ImageCard from "@/reusableComponents/card";

export default function TargetAudienceSectionComp(props) {
  const {
    label,
    title,
    subtitle,
    columns,
    gap,
    minColWidth,
    centerTitle,
    items,
  } = props;

  return (
    <Container variant="primary">
      <GridSection
        label={label}
        title={title}
        subtitle={subtitle}
        columns={columns}
        gap={gap}
        minColWidth={minColWidth}
        centerTitle={centerTitle}
        items={items?.map((item) => ({
          colSpan: item.colSpan || 1,
          rowSpan: item.rowSpan || 1,
          component: (
            <ImageCard
              heading={item.heading}
              description={item.description}
              imageLink={item.imageLink}
              textPosition={item.textPosition || "bottom"}
            />
          ),
        }))}
      />
    </Container>
  );
}
