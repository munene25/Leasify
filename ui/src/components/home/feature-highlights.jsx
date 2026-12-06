const FeatureHighlights = ({ features }) => {
	return (
		<section className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-8">
			{features.map(({ icon: Icon, title, description }) => (
				<div key={title} className="space-y-2">
					<div className="flex items-center gap-1">
						<Icon className="size-4 text-primary shrink-0" />
						<h4 className="font-semibold text-foreground whitespace-nowrap">{title}</h4>
					</div>

					<p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
				</div>
			))}
		</section>
	);
};

export default FeatureHighlights;
